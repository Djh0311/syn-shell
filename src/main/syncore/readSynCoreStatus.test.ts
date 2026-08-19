import { describe, expect, it, vi } from "vitest";
import type { F2BridgeResponse } from "@/shared/contracts/f2-shell-core-bridge";
import { readSynCoreStatus } from "./readSynCoreStatus";
import type { SynCoreClient } from "./SynCoreClient";

const ok = (method: string, payload: Record<string, unknown>): F2BridgeResponse => ({
  schema_version: "syn.f2.shell-core-bridge.response.v1",
  request_id: `test:${method}`,
  method: method as F2BridgeResponse["method"],
  ok: true,
  code: "F2_OK",
  result: { result_kind: "secretary_role_session_status", payload },
  receipt: { idempotency_key: null, replayed: false, external_refs: [] },
});

function clientWith(responses: F2BridgeResponse[]): SynCoreClient {
  const call = vi.fn<SynCoreClient["call"]>();
  call.mockResolvedValueOnce(responses[0]!).mockResolvedValueOnce(responses[1]!);
  return {
    running: true,
    call,
  } as unknown as SynCoreClient;
}

describe("readSynCoreStatus", () => {
  it("returns an unavailable projection without a configured client", async () => {
    await expect(readSynCoreStatus(null, 123)).resolves.toEqual({
      bridge: "unavailable",
      secretary: null,
      globalSupervisor: null,
      observedAt: 123,
    });
  });

  it("projects only the read-only v1 status fields", async () => {
    const client = clientWith([
      ok("role_session.secretary_status", {
        host: "SECRETARY",
        session_state: "ACTIVE",
        session_revision: 3,
        actor_id: "must-not-cross-ipc",
      }),
      ok("role_session.global_supervisor_status", {
        availability: "ready",
        state: "ACTIVE",
        read_only: true,
        project_write_capability: false,
        provider_handle_authorizes: false,
      }),
    ]);

    await expect(readSynCoreStatus(client, 456)).resolves.toEqual({
      bridge: "ready",
      secretary: { host: "SECRETARY", sessionState: "ACTIVE", sessionRevision: 3 },
      globalSupervisor: {
        availability: "ready",
        state: "ACTIVE",
        readOnly: true,
        projectWriteCapability: false,
      },
      observedAt: 456,
    });
    expect(client.call).toHaveBeenCalledWith("role_session.secretary_status", {});
    expect(client.call).toHaveBeenCalledWith("role_session.global_supervisor_status", {});
  });

  it("returns a bounded error projection when the bridge rejects", async () => {
    const client = {
      running: true,
      call: vi.fn<SynCoreClient["call"]>().mockRejectedValue(new Error("bridge request failed")),
    } as unknown as SynCoreClient;
    await expect(readSynCoreStatus(client, 789)).resolves.toMatchObject({
      bridge: "error",
      secretary: null,
      globalSupervisor: null,
      observedAt: 789,
      error: "bridge request failed",
    });
  });
});
