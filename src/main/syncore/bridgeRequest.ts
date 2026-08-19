import { randomUUID } from "node:crypto";
import {
  F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS,
  F2_MAX_EXTERNAL_REFS,
  F2_MAX_REQUEST_ID_BYTES,
  F2_READ_V2_REQUEST_SCHEMA_VERSION,
  F2_REQUEST_SCHEMA_VERSION,
  F2_TRANSPORT_METHOD_STOP,
  type F2BridgeMethod,
  type F2BridgeRequestEnvelope,
  type F2ExternalRef,
  type F2ReadV2Method,
  type F2ReadV2RequestEnvelope,
} from "@/shared/contracts/f2-shell-core-bridge";

const DEFAULT_DEADLINE_BUDGET_MS = 20_000;

export interface BuildBridgeRequestInput<P> {
  method: F2BridgeMethod;
  params: P;
  nowMs: number;
  maxRequestTimeoutMs?: number;
  requestId?: string;
  externalRefs?: F2ExternalRef[];
}

export interface BuildReadV2RequestInput<P> {
  method: F2ReadV2Method;
  params: P;
  nowMs: number;
  maxRequestTimeoutMs?: number;
  requestId?: string;
  externalRefs?: F2ExternalRef[];
}

function byteLength(value: string): number {
  return Buffer.byteLength(value, "utf8");
}

function containsControlCharacter(value: string): boolean {
  for (let index = 0; index < value.length; index += 1) {
    if (value.charCodeAt(index) < 0x20) {
      return true;
    }
  }
  return false;
}

function assertControlFree(label: string, value: string): void {
  if (value.length === 0 || containsControlCharacter(value)) {
    throw new Error(`${label} must be non-empty and control-free`);
  }
}

export function resolveDeadlineUnixMs(
  nowMs: number,
  maxRequestTimeoutMs: number = F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS,
): number {
  const cap = Math.min(maxRequestTimeoutMs, F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS);
  if (cap < 1) {
    throw new Error("maxRequestTimeoutMs must be >= 1");
  }
  const budget = Math.min(DEFAULT_DEADLINE_BUDGET_MS, cap);
  return nowMs + budget;
}

export function buildBridgeRequest<P>(
  input: BuildBridgeRequestInput<P>,
): F2BridgeRequestEnvelope<P> {
  const requestId = input.requestId ?? `f2:${input.method}:${randomUUID()}`;
  assertControlFree("request_id", requestId);
  if (byteLength(requestId) > F2_MAX_REQUEST_ID_BYTES) {
    throw new Error(`request_id exceeds ${F2_MAX_REQUEST_ID_BYTES} bytes`);
  }

  const externalRefs = input.externalRefs;
  if (externalRefs && externalRefs.length > F2_MAX_EXTERNAL_REFS) {
    throw new Error(`external_refs exceeds ${F2_MAX_EXTERNAL_REFS} entries`);
  }

  const envelope: F2BridgeRequestEnvelope<P> = {
    schema_version: F2_REQUEST_SCHEMA_VERSION,
    request_id: requestId,
    method: input.method,
    params: input.params,
    ...(externalRefs ? { external_refs: externalRefs } : {}),
  };

  if (input.method !== F2_TRANSPORT_METHOD_STOP) {
    envelope.deadline_unix_ms = resolveDeadlineUnixMs(input.nowMs, input.maxRequestTimeoutMs);
  }

  return envelope;
}

export function buildReadV2Request<P>(
  input: BuildReadV2RequestInput<P>,
): F2ReadV2RequestEnvelope<P> {
  const requestId = input.requestId ?? `f2:${input.method}:${randomUUID()}`;
  assertControlFree("request_id", requestId);
  if (byteLength(requestId) > F2_MAX_REQUEST_ID_BYTES) {
    throw new Error(`request_id exceeds ${F2_MAX_REQUEST_ID_BYTES} bytes`);
  }
  const externalRefs = input.externalRefs;
  if (externalRefs && externalRefs.length > F2_MAX_EXTERNAL_REFS) {
    throw new Error(`external_refs exceeds ${F2_MAX_EXTERNAL_REFS} entries`);
  }
  return {
    schema_version: F2_READ_V2_REQUEST_SCHEMA_VERSION,
    request_id: requestId,
    method: input.method,
    deadline_unix_ms: resolveDeadlineUnixMs(input.nowMs, input.maxRequestTimeoutMs),
    params: input.params,
    ...(externalRefs ? { external_refs: externalRefs } : {}),
  };
}
