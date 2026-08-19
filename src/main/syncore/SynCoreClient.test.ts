import { EventEmitter } from "node:events";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { F2_OK, F2_RESPONSE_SCHEMA_VERSION } from "@/shared/contracts/f2-shell-core-bridge";
import { SynCoreClient } from "./SynCoreClient";
import type { SynCoreBridgeConfig } from "./loadSynCoreBridgeConfig";

const spawnMock = vi.hoisted(() => vi.fn<(...args: unknown[]) => unknown>());

vi.mock("node:child_process", async (importOriginal) => {
  const actual = await importOriginal<typeof import("node:child_process")>();
  return { ...actual, spawn: spawnMock };
});

vi.mock("@/shared/processTree", () => ({
  terminateChildProcessTree: vi.fn<() => void>(),
}));

interface FakeChild extends EventEmitter {
  pid: number;
  killed: boolean;
  stdin: { destroyed: boolean; write: ReturnType<typeof vi.fn>; once: ReturnType<typeof vi.fn> };
  stdout: EventEmitter;
  stderr: EventEmitter;
}

function makeFakeChild(): FakeChild {
  const child = new EventEmitter() as FakeChild;
  child.pid = 4242;
  child.killed = false;
  child.stdin = {
    destroyed: false,
    write: vi.fn<(...args: unknown[]) => boolean>(() => true),
    once: vi.fn<(...args: unknown[]) => void>(),
  };
  child.stdout = new EventEmitter();
  child.stderr = new EventEmitter();
  return child;
}

const config: SynCoreBridgeConfig = {
  coreBinaryPath: "/tmp/core-bin",
  appDataRoot: "/tmp/root/local.codex.governance.workbench",
  indexSeedPath: "/tmp/index-seed.json",
  tasksSeedPath: "/tmp/tasks-seed.md",
  roleSessionProjectLocator: "project:f2-core-provisioned",
  maxRequestTimeoutMs: 30000,
};

describe("SynCoreClient", () => {
  beforeEach(() => {
    spawnMock.mockReset();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("spawns the contract CLI and resolves one NDJSON response", async () => {
    const child = makeFakeChild();
    spawnMock.mockReturnValue(child);
    const client = new SynCoreClient({ config });
    client.start();

    expect(spawnMock).toHaveBeenCalledWith(
      config.coreBinaryPath,
      [
        "__syn_bridge",
        "--app-data-root",
        config.appDataRoot,
        "--index-seed",
        config.indexSeedPath,
        "--tasks-seed",
        config.tasksSeedPath,
        "--role-session-project-locator",
        config.roleSessionProjectLocator,
        "--max-request-timeout-ms",
        "30000",
      ],
      expect.objectContaining({ stdio: ["pipe", "pipe", "pipe"] }),
    );

    const pending = client.call("role_session.secretary_status", {});
    await vi.waitFor(() => expect(child.stdin.write).toHaveBeenCalled());
    const sent = JSON.parse(String(child.stdin.write.mock.calls[0]?.[0]).trim()) as {
      request_id: string;
      method: string;
    };
    expect(sent.method).toBe("role_session.secretary_status");

    child.stdout.emit(
      "data",
      `${JSON.stringify({
        schema_version: F2_RESPONSE_SCHEMA_VERSION,
        request_id: sent.request_id,
        method: sent.method,
        ok: true,
        code: F2_OK,
        result: { result_kind: "secretary_role_session_status", payload: { host: "SECRETARY" } },
        receipt: { idempotency_key: null, replayed: false, external_refs: [] },
      })}\n`,
    );

    const response = await pending;
    if (!response.ok) {
      throw new Error(`expected F2_OK response, got ${response.code}`);
    }
    expect(response.result.payload.host).toBe("SECRETARY");
    client.dispose();
  });

  it("rejects in-flight requests when the child exits with no response", async () => {
    const child = makeFakeChild();
    spawnMock.mockReturnValue(child);
    const client = new SynCoreClient({ config });
    client.start();
    const pending = client.call("role_session.global_supervisor_status", {});
    await vi.waitFor(() => expect(child.stdin.write).toHaveBeenCalled());
    child.emit("exit", 1, null);
    await expect(pending).rejects.toThrow(/exited/);
  });
});
