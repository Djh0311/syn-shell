import { describe, expect, it, vi } from "vitest";
import { readSynCoreSecretary } from "./readSynCoreSecretary";

describe("readSynCoreSecretary", () => {
  it("filters message bodies and retains brief/history metadata", async () => {
    const callReadV2 = vi.fn<() => Promise<unknown>>().mockResolvedValue({
      schema_version: "syn.f2.shell-core-bridge.response.v2",
      request_id: "secretary:1",
      method: "secretary.brief_history_snapshot",
      ok: true,
      code: "F2_OK",
      result: {
        result_kind: "secretary_brief_history_snapshot",
        payload: {
          daily: {
            status: "READY",
            daily_brief: { daily_window_id: "daily-window:1", ordered_item_refs: ["item:1"] },
          },
          history: {
            history_ref: "history:1",
            turns: [
              {
                turn_ref: "turn:1",
                client_message_ref: "client:1",
                state: "SUCCEEDED",
                started_at_utc: "2026-08-20T00:00:00Z",
                user_message: { text: "must not cross" },
              },
            ],
          },
        },
      },
    });
    const result = await readSynCoreSecretary({ running: true, callReadV2 } as never);
    expect(result).toEqual({
      status: "ready",
      dailyStatus: "READY",
      dailyWindowId: "daily-window:1",
      orderedItemRefs: ["item:1"],
      historyRef: "history:1",
      turns: [
        {
          turnRef: "turn:1",
          clientMessageRef: "client:1",
          state: "SUCCEEDED",
          startedAtUtc: "2026-08-20T00:00:00Z",
        },
      ],
    });
    expect(callReadV2).toHaveBeenCalledWith("secretary.brief_history_snapshot", {});
  });

  it("fails closed when the client is unavailable", async () => {
    await expect(readSynCoreSecretary({ running: false } as never)).resolves.toEqual({
      status: "unavailable",
      orderedItemRefs: [],
      turns: [],
    });
    await expect(
      readSynCoreSecretary({
        running: true,
        callReadV2: vi.fn<() => Promise<unknown>>().mockRejectedValue(new Error("core down")),
      } as never),
    ).resolves.toMatchObject({ status: "error", error: "core down" });
  });
});
