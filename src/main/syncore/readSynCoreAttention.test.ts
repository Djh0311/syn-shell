import { describe, expect, it, vi } from "vitest";
import type { SynCoreClient } from "./SynCoreClient";
import { readSynCoreAttention } from "./readSynCoreAttention";

function clientWith(callReadV2: SynCoreClient["callReadV2"]): SynCoreClient {
  return { running: true, callReadV2 } as unknown as SynCoreClient;
}

describe("readSynCoreAttention", () => {
  it("projects only scrubbed attention and inbox display fields", async () => {
    const callReadV2 = vi.fn<SynCoreClient["callReadV2"]>().mockResolvedValue({
      schema_version: "syn.f2.shell-core-bridge.response.v2",
      request_id: "attention:1",
      method: "attention.inbox_snapshot",
      ok: true,
      code: "F2_OK",
      result: {
        result_kind: "attention_inbox_snapshot",
        payload: {
          scope_ref: "scope:primary",
          scope_source_watermark: "watermark:opaque",
          inbox_items: [
            {
              inbox_item_id: "inbox:one",
              source_owner_ref: "must-not-cross",
              status: "NEW",
              priority_rank: 1,
              priority_reason_text: "User decision",
              due_at_utc: null,
              received_at_utc: "2026-08-20T00:00:00Z",
              last_source_change_at_utc: "2026-08-20T00:00:00Z",
              scrubbed_summary_ref: "summary:one",
              revision: 2,
            },
          ],
          open_loops: [],
        },
      },
      receipt: { idempotency_key: null, replayed: false, external_refs: [] },
    });
    const projection = await readSynCoreAttention(clientWith(callReadV2), 123);
    expect(projection).toEqual({
      bridge: "ready",
      scopeSourceWatermark: "watermark:opaque",
      inboxItems: [
        {
          id: "inbox:one",
          status: "NEW",
          priorityRank: 1,
          priorityReason: "User decision",
          dueAtUtc: null,
          receivedAtUtc: "2026-08-20T00:00:00Z",
          lastSourceChangeAtUtc: "2026-08-20T00:00:00Z",
          scrubbedSummaryRef: "summary:one",
          revision: 2,
        },
      ],
      openLoops: [],
      observedAt: 123,
    });
    expect(callReadV2).toHaveBeenCalledWith("attention.inbox_snapshot", {});
  });

  it("fails closed when the core client is unavailable", async () => {
    await expect(readSynCoreAttention(null, 456)).resolves.toEqual({
      bridge: "unavailable",
      scopeSourceWatermark: null,
      inboxItems: [],
      openLoops: [],
      observedAt: 456,
    });
  });

  it("returns a bounded error projection for rejected reads", async () => {
    const callReadV2 = vi
      .fn<SynCoreClient["callReadV2"]>()
      .mockRejectedValue(new Error("x".repeat(400)));
    const projection = await readSynCoreAttention(clientWith(callReadV2), 789);
    expect(projection.bridge).toBe("error");
    expect(projection.error).toHaveLength(240);
    expect(projection.inboxItems).toEqual([]);
  });
});
