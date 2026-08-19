import type {
  SynCoreAttentionProjection,
  SynAttentionItemProjection,
} from "@/shared/contracts/syn-core-attention";
import type { SynCoreClient } from "./SynCoreClient";

function errorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.length > 240 ? `${message.slice(0, 237)}...` : message;
}

function recordValue(value: unknown): Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("attention.inbox_snapshot returned an invalid payload");
  }
  return value as Record<string, unknown>;
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function numberValue(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function readItems(
  value: unknown,
  idKey: "inbox_item_id" | "open_loop_id",
): SynAttentionItemProjection[] {
  if (!Array.isArray(value)) {
    throw new Error(`attention.inbox_snapshot ${idKey} collection is invalid`);
  }
  return value.map((raw) => {
    const item = recordValue(raw);
    const id = stringValue(item[idKey]);
    const status = stringValue(item.status);
    const priorityReason = stringValue(item.priority_reason_text);
    const priorityRank = numberValue(item.priority_rank);
    if (!id || !status || !priorityReason || priorityRank === null) {
      throw new Error(`attention.inbox_snapshot ${idKey} item is invalid`);
    }
    return {
      id,
      status,
      priorityRank,
      priorityReason,
      dueAtUtc: stringValue(item.due_at_utc),
      receivedAtUtc: stringValue(item.received_at_utc),
      lastSourceChangeAtUtc: stringValue(item.last_source_change_at_utc),
      scrubbedSummaryRef: stringValue(item.scrubbed_summary_ref),
      revision: numberValue(item.revision),
    };
  });
}

export async function readSynCoreAttention(
  client: SynCoreClient | null,
  now = Date.now(),
): Promise<SynCoreAttentionProjection> {
  if (!client || !client.running) {
    return {
      bridge: "unavailable",
      scopeSourceWatermark: null,
      inboxItems: [],
      openLoops: [],
      observedAt: now,
    };
  }

  try {
    const response = await client.callReadV2("attention.inbox_snapshot", {});
    if (!response.ok) {
      throw new Error(
        `${response.code}${response.error?.core_code ? `: ${response.error.core_code}` : ""}`,
      );
    }
    const payload = recordValue(response.result.payload);
    return {
      bridge: "ready",
      scopeSourceWatermark: stringValue(payload.scope_source_watermark),
      inboxItems: readItems(payload.inbox_items, "inbox_item_id"),
      openLoops: readItems(payload.open_loops, "open_loop_id"),
      observedAt: now,
    };
  } catch (error) {
    return {
      bridge: "error",
      scopeSourceWatermark: null,
      inboxItems: [],
      openLoops: [],
      observedAt: now,
      error: errorMessage(error),
    };
  }
}
