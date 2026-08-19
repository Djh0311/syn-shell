import { spawn, type ChildProcessWithoutNullStreams } from "node:child_process";
import type { PoracodeDiagnosticTags } from "@/shared/diagnostics/sentryPrivacy";
import { terminateChildProcessTree } from "@/shared/processTree";
import {
  F2_TRANSPORT_METHOD_STOP,
  type F2BridgeMethod,
  type F2BridgeRequestEnvelope,
  type F2BridgeResponse,
  type F2EmptyParams,
  type F2ExternalRef,
  type F2ReadV2Method,
  type F2ReadV2RequestEnvelope,
  type F2ReadV2Response,
  type SynCoreBridgeResponse,
} from "@/shared/contracts/f2-shell-core-bridge";
import { buildBridgeRequest, buildReadV2Request } from "./bridgeRequest";
import type { SynCoreBridgeConfig } from "./loadSynCoreBridgeConfig";

export interface SynCoreClientOptions {
  config: SynCoreBridgeConfig;
  reportError?(error: unknown, tags?: PoracodeDiagnosticTags): void;
}

interface PendingRequest {
  resolve: (value: SynCoreBridgeResponse) => void;
  reject: (reason?: unknown) => void;
}

function isBridgeResponse(value: unknown): value is SynCoreBridgeResponse {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    (record.schema_version === "syn.f2.shell-core-bridge.response.v1" ||
      record.schema_version === "syn.f2.shell-core-bridge.response.v2") &&
    typeof record.request_id === "string" &&
    typeof record.method === "string" &&
    typeof record.ok === "boolean"
  );
}

/**
 * Main-process owner of the Syn `__syn_bridge` child.
 * Renderer must never spawn this process or touch its stdio.
 */
export class SynCoreClient {
  private child: ChildProcessWithoutNullStreams | null = null;
  private disposed = false;
  private stdoutBuffer = "";
  private readonly pendingRequests = new Map<string, PendingRequest>();

  constructor(private readonly options: SynCoreClientOptions) {}

  private rejectPendingRequests(error: Error): void {
    for (const [id, pending] of this.pendingRequests) {
      pending.reject(error);
      this.pendingRequests.delete(id);
    }
  }

  start(): void {
    if (this.disposed) {
      throw new Error("SynCoreClient is disposed");
    }
    this.stop(new Error("Syn-core bridge restarting"));

    const { config } = this.options;
    const args = [
      "__syn_bridge",
      "--app-data-root",
      config.appDataRoot,
      "--index-seed",
      config.indexSeedPath,
      "--tasks-seed",
      config.tasksSeedPath,
      "--role-session-project-locator",
      config.roleSessionProjectLocator,
    ];
    if (config.maxRequestTimeoutMs !== undefined) {
      args.push("--max-request-timeout-ms", String(config.maxRequestTimeoutMs));
    }

    const childEnv = { ...process.env };
    delete childEnv.SYN_R4_ACCEPTANCE_PROFILE;

    const child = spawn(config.coreBinaryPath, args, {
      stdio: ["pipe", "pipe", "pipe"],
      env: childEnv,
    });

    this.child = child;
    this.stdoutBuffer = "";

    child.stdout.on("data", (chunk: string | Buffer) => {
      this.consumeStdout(typeof chunk === "string" ? chunk : chunk.toString("utf8"));
    });
    child.stderr.on("data", (chunk: string | Buffer) => {
      process.stderr.write(chunk);
    });

    child.on("exit", (code, signal) => {
      if (this.child !== child) {
        return;
      }
      this.child = null;
      this.rejectPendingRequests(
        new Error(`Syn-core bridge exited (code=${code ?? "null"} signal=${signal ?? "null"})`),
      );
    });

    child.on("error", (error) => {
      this.options.reportError?.(error, { "poracode.feature_area": "syncore" });
      this.rejectPendingRequests(error);
    });

    console.log(
      `[syncore] spawned __syn_bridge pid=${child.pid ?? "unknown"} app-data-root last-component=local.codex.governance.workbench`,
    );
  }

  stop(error: Error): void {
    const child = this.child;
    if (!child) {
      return;
    }
    this.child = null;
    this.rejectPendingRequests(error);
    terminateChildProcessTree(child);
  }

  dispose(): void {
    this.disposed = true;
    this.stop(new Error("Syn-core bridge exited"));
  }

  get running(): boolean {
    return this.child !== null;
  }

  async call<P extends object>(
    method: F2BridgeMethod,
    params: P,
    options?: { externalRefs?: F2ExternalRef[]; requestId?: string },
  ): Promise<F2BridgeResponse> {
    const child = this.child;
    if (!child || child.killed || child.stdin.destroyed) {
      return Promise.reject(new Error("Syn-core bridge is not running."));
    }

    const request = buildBridgeRequest({
      method,
      params,
      nowMs: Date.now(),
      ...(this.options.config.maxRequestTimeoutMs !== undefined
        ? { maxRequestTimeoutMs: this.options.config.maxRequestTimeoutMs }
        : {}),
      ...(options?.requestId ? { requestId: options.requestId } : {}),
      ...(options?.externalRefs ? { externalRefs: options.externalRefs } : {}),
    });

    return this.send<F2BridgeResponse>(child, request);
  }

  async callReadV2<P extends object>(
    method: F2ReadV2Method,
    params: P,
    options?: { externalRefs?: F2ExternalRef[]; requestId?: string },
  ): Promise<F2ReadV2Response> {
    const child = this.child;
    if (!child || child.killed || child.stdin.destroyed) {
      return Promise.reject(new Error("Syn-core bridge is not running."));
    }
    const request = buildReadV2Request({
      method,
      params,
      nowMs: Date.now(),
      ...(this.options.config.maxRequestTimeoutMs !== undefined
        ? { maxRequestTimeoutMs: this.options.config.maxRequestTimeoutMs }
        : {}),
      ...(options?.requestId ? { requestId: options.requestId } : {}),
      ...(options?.externalRefs ? { externalRefs: options.externalRefs } : {}),
    });
    return this.send<F2ReadV2Response>(child, request);
  }

  async stopBridge(): Promise<F2BridgeResponse> {
    return this.call<F2EmptyParams>(F2_TRANSPORT_METHOD_STOP, {});
  }

  private send<T extends SynCoreBridgeResponse>(
    child: ChildProcessWithoutNullStreams,
    request: F2BridgeRequestEnvelope<unknown> | F2ReadV2RequestEnvelope<unknown>,
  ): Promise<T> {
    const line = `${JSON.stringify(request)}\n`;
    const timeoutMs =
      request.deadline_unix_ms !== undefined
        ? Math.max(1, request.deadline_unix_ms - Date.now() + 250)
        : 5_000;

    return new Promise<T>((resolve, reject) => {
      const timeout = setTimeout(() => {
        if (this.pendingRequests.delete(request.request_id)) {
          reject(new Error(`Syn-core bridge request "${request.method}" timed out.`));
        }
      }, timeoutMs);
      timeout.unref?.();

      const settle = (fn: (value: T) => void, value: T): void => {
        clearTimeout(timeout);
        fn(value);
      };

      this.pendingRequests.set(request.request_id, {
        resolve: (value) => settle(resolve, value as T),
        reject: (reason) => {
          clearTimeout(timeout);
          reject(reason);
        },
      });

      try {
        const ok = child.stdin.write(line);
        if (!ok) {
          child.stdin.once("error", (error) => {
            const pending = this.pendingRequests.get(request.request_id);
            if (!pending) return;
            this.pendingRequests.delete(request.request_id);
            pending.reject(error);
          });
        }
      } catch (error) {
        this.pendingRequests.delete(request.request_id);
        clearTimeout(timeout);
        reject(error);
      }
    });
  }

  private consumeStdout(chunk: string): void {
    this.stdoutBuffer += chunk;
    let newline = this.stdoutBuffer.indexOf("\n");
    while (newline >= 0) {
      const raw = this.stdoutBuffer.slice(0, newline).replace(/\r$/, "");
      this.stdoutBuffer = this.stdoutBuffer.slice(newline + 1);
      if (raw.trim().length > 0) {
        this.dispatchLine(raw);
      }
      newline = this.stdoutBuffer.indexOf("\n");
    }
  }

  private dispatchLine(raw: string): void {
    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch {
      this.options.reportError?.(new Error("Syn-core bridge stdout was not JSON"), {
        "poracode.feature_area": "syncore",
      });
      return;
    }
    if (!isBridgeResponse(parsed)) {
      this.options.reportError?.(new Error("Syn-core bridge stdout was not a typed envelope"), {
        "poracode.feature_area": "syncore",
      });
      return;
    }
    const pending = this.pendingRequests.get(parsed.request_id);
    if (!pending) {
      return;
    }
    this.pendingRequests.delete(parsed.request_id);
    pending.resolve(parsed);
  }
}
