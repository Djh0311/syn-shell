import type {
  SynCoreSecretaryProjection,
  SynSecretaryTurnProjection,
} from "@/shared/contracts/syn-core-secretary";
import type { F2ReadV2Response } from "@/shared/contracts/f2-shell-core-bridge";
import type { SynCoreClient } from "./SynCoreClient";

function boundedError(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 240);
}

function parseTurns(value: unknown): SynSecretaryTurnProjection[] {
  if (!Array.isArray(value)) throw new Error("secretary history turns are invalid");
  return value.map((raw) => {
    if (!raw || typeof raw !== "object") throw new Error("secretary history turn is invalid");
    const row = raw as Record<string, unknown>;
    if (
      typeof row.turn_ref !== "string" ||
      typeof row.client_message_ref !== "string" ||
      typeof row.state !== "string" ||
      typeof row.started_at_utc !== "string"
    ) {
      throw new Error("secretary history turn is incomplete");
    }
    return {
      turnRef: row.turn_ref,
      clientMessageRef: row.client_message_ref,
      state: row.state,
      ...(typeof row.error_code === "string" ? { errorCode: row.error_code } : {}),
      startedAtUtc: row.started_at_utc,
      ...(typeof row.terminal_at_utc === "string" ? { terminalAtUtc: row.terminal_at_utc } : {}),
    };
  });
}

export async function readSynCoreSecretary(
  client: SynCoreClient | null,
): Promise<SynCoreSecretaryProjection> {
  if (!client?.running) return { status: "unavailable", orderedItemRefs: [], turns: [] };
  try {
    const response = (await client.callReadV2(
      "secretary.brief_history_snapshot",
      {},
    )) as F2ReadV2Response;
    if (!response.ok)
      throw new Error(`${response.code}: ${response.error?.message ?? "core rejected"}`);
    if (response.result.result_kind !== "secretary_brief_history_snapshot") {
      throw new Error("secretary read returned unexpected result");
    }
    const payload = response.result.payload;
    const daily = payload.daily;
    const history = payload.history;
    if (!daily || typeof daily !== "object" || !history || typeof history !== "object") {
      throw new Error("secretary read returned invalid payload");
    }
    const dailyRecord = daily as Record<string, unknown>;
    const historyRecord = history as Record<string, unknown>;
    const dailyStatus = dailyRecord.status;
    if (dailyStatus !== "READY" && dailyStatus !== "UNAVAILABLE" && dailyStatus !== "DISABLED") {
      throw new Error("secretary daily status is invalid");
    }
    const dailyBrief = dailyRecord.daily_brief;
    const dailyBriefRecord =
      dailyBrief && typeof dailyBrief === "object" ? (dailyBrief as Record<string, unknown>) : null;
    const orderedItemRefs =
      dailyBriefRecord && Array.isArray(dailyBriefRecord.ordered_item_refs)
        ? dailyBriefRecord.ordered_item_refs.filter(
            (item): item is string => typeof item === "string",
          )
        : [];
    return {
      status: "ready",
      dailyStatus,
      ...(typeof dailyBriefRecord?.daily_window_id === "string"
        ? { dailyWindowId: dailyBriefRecord.daily_window_id }
        : {}),
      orderedItemRefs,
      ...(typeof historyRecord.history_ref === "string"
        ? { historyRef: historyRecord.history_ref }
        : {}),
      turns: parseTurns(historyRecord.turns),
    };
  } catch (error) {
    return { status: "error", orderedItemRefs: [], turns: [], error: boundedError(error) };
  }
}
