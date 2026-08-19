import { describe, expect, it, vi } from "vitest";
import { readSynCoreAudit } from "./readSynCoreAudit";

describe("readSynCoreAudit", () => {
  it("projects bounded audit refs and explicit bridge config", async () => {
    const callReadV2 = vi.fn<() => Promise<unknown>>().mockResolvedValue({
      ok: true,
      code: "F2_OK",
      method: "audit.ledger_snapshot",
      result: {
        result_kind: "audit_ledger_snapshot",
        payload: {
          revision: 4,
          entries: [
            {
              event_id: "audit:1",
              event_type: "workflow_state_initialized",
              target_ref: "/must-not-cross",
              created_at: "2026-08-20T00:00:00Z",
              reason: "must-not-cross",
            },
          ],
          bridge_config: {
            transport: "local-core-bridge",
            read_only: true,
            invocation_class: "CORE_LOCAL_NO_PROVIDER",
            contract_id: "f2-shell-core-bridge-v2-audit-addendum",
            method: "audit.ledger_snapshot",
            app_data_root: "/must-not-cross",
          },
        },
      },
    });
    await expect(readSynCoreAudit({ running: true, callReadV2 } as never)).resolves.toEqual({
      status: "ready",
      revision: 4,
      entries: [
        {
          eventId: "audit:1",
          eventType: "workflow_state_initialized",
          targetRef: "/must-not-cross",
          createdAt: "2026-08-20T00:00:00Z",
        },
      ],
      bridgeConfig: {
        transport: "local-core-bridge",
        readOnly: true,
        invocationClass: "CORE_LOCAL_NO_PROVIDER",
        contractId: "f2-shell-core-bridge-v2-audit-addendum",
        method: "audit.ledger_snapshot",
      },
    });
    expect(callReadV2).toHaveBeenCalledWith("audit.ledger_snapshot", {});
  });

  it("fails closed when the core is unavailable or rejects", async () => {
    await expect(readSynCoreAudit({ running: false } as never)).resolves.toEqual({
      status: "unavailable",
      revision: 0,
      entries: [],
    });
    await expect(
      readSynCoreAudit({
        running: true,
        callReadV2: vi.fn<() => Promise<unknown>>().mockRejectedValue(new Error("audit down")),
      } as never),
    ).resolves.toMatchObject({ status: "error", entries: [], error: "audit down" });
  });
});
