import type {
  SynCoreAuditProjection,
  SynAuditLedgerEntry,
} from "@/shared/contracts/syn-core-audit";
import type { F2ReadV2Response } from "@/shared/contracts/f2-shell-core-bridge";
import type { SynCoreClient } from "./SynCoreClient";

function boundedError(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 240);
}

function entries(payload: Record<string, unknown>): SynAuditLedgerEntry[] {
  if (!Array.isArray(payload.entries)) throw new Error("audit.ledger_snapshot entries are invalid");
  return payload.entries.map((raw) => {
    if (!raw || typeof raw !== "object") throw new Error("audit.ledger_snapshot entry is invalid");
    const row = raw as Record<string, unknown>;
    if (typeof row.event_id !== "string" || typeof row.event_type !== "string") {
      throw new Error("audit.ledger_snapshot entry is incomplete");
    }
    return {
      eventId: row.event_id,
      eventType: row.event_type,
      ...(typeof row.target_ref === "string" ? { targetRef: row.target_ref } : {}),
      ...(typeof row.created_at === "string" ? { createdAt: row.created_at } : {}),
    };
  });
}

export async function readSynCoreAudit(
  client: SynCoreClient | null,
): Promise<SynCoreAuditProjection> {
  if (!client?.running) return { status: "unavailable", revision: 0, entries: [] };
  try {
    const response = (await client.callReadV2("audit.ledger_snapshot", {})) as F2ReadV2Response;
    if (!response.ok)
      throw new Error(`${response.code}: ${response.error?.message ?? "core rejected"}`);
    if (response.result.result_kind !== "audit_ledger_snapshot") {
      throw new Error("audit.ledger_snapshot returned unexpected result");
    }
    const payload = response.result.payload;
    if (typeof payload.revision !== "number")
      throw new Error("audit.ledger_snapshot revision is invalid");
    const config = payload.bridge_config;
    if (!config || typeof config !== "object")
      throw new Error("audit.ledger_snapshot config is invalid");
    const configRecord = config as Record<string, unknown>;
    if (
      typeof configRecord.transport !== "string" ||
      typeof configRecord.read_only !== "boolean" ||
      typeof configRecord.invocation_class !== "string" ||
      typeof configRecord.contract_id !== "string" ||
      typeof configRecord.method !== "string"
    ) {
      throw new Error("audit.ledger_snapshot config is incomplete");
    }
    return {
      status: "ready",
      revision: payload.revision,
      entries: entries(payload),
      bridgeConfig: {
        transport: configRecord.transport,
        readOnly: configRecord.read_only,
        invocationClass: configRecord.invocation_class,
        contractId: configRecord.contract_id,
        method: configRecord.method,
      },
    };
  } catch (error) {
    return { status: "error", revision: 0, entries: [], error: boundedError(error) };
  }
}
