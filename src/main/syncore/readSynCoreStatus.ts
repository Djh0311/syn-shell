import type { F2BridgeOkResponse, F2BridgeResponse } from "@/shared/contracts/f2-shell-core-bridge";
import type { SynCoreStatusProjection } from "@/shared/contracts/syn-core-status";
import type { SynCoreClient } from "./SynCoreClient";

function requireOk(response: F2BridgeResponse, method: string): F2BridgeOkResponse {
  if (!response.ok) {
    throw new Error(`${method} failed: ${response.code}`);
  }
  return response;
}

function stringValue(value: unknown): string | null {
  return typeof value === "string" && value.length > 0 ? value : null;
}

function numberValue(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) ? value : null;
}

function booleanValue(value: unknown): boolean | null {
  return typeof value === "boolean" ? value : null;
}

function errorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : String(error);
  return message.length > 240 ? `${message.slice(0, 237)}...` : message;
}

export async function readSynCoreStatus(
  client: SynCoreClient | null,
  now = Date.now(),
): Promise<SynCoreStatusProjection> {
  if (!client || !client.running) {
    return { bridge: "unavailable", secretary: null, globalSupervisor: null, observedAt: now };
  }

  try {
    const [secretaryResponse, globalResponse] = await Promise.all([
      client.call("role_session.secretary_status", {}),
      client.call("role_session.global_supervisor_status", {}),
    ]);
    const secretary = requireOk(secretaryResponse, "role_session.secretary_status").result.payload;
    const globalSupervisor = requireOk(globalResponse, "role_session.global_supervisor_status")
      .result.payload;

    return {
      bridge: "ready",
      secretary: {
        host: stringValue(secretary.host),
        sessionState: stringValue(secretary.session_state),
        sessionRevision: numberValue(secretary.session_revision),
      },
      globalSupervisor: {
        availability: stringValue(globalSupervisor.availability),
        state: stringValue(globalSupervisor.state),
        readOnly: booleanValue(globalSupervisor.read_only),
        projectWriteCapability: booleanValue(globalSupervisor.project_write_capability),
      },
      observedAt: now,
    };
  } catch (error) {
    return {
      bridge: "error",
      secretary: null,
      globalSupervisor: null,
      observedAt: now,
      error: errorMessage(error),
    };
  }
}
