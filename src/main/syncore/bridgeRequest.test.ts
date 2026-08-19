import { describe, expect, it } from "vitest";
import {
  F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS,
  F2_REQUEST_SCHEMA_VERSION,
} from "@/shared/contracts/f2-shell-core-bridge";
import { buildBridgeRequest, resolveDeadlineUnixMs } from "./bridgeRequest";

describe("buildBridgeRequest", () => {
  it("pins the contract schema and generates a deadline within the 30000ms cap", () => {
    const nowMs = 1_787_134_656_000;
    const request = buildBridgeRequest({
      method: "role_session.secretary_status",
      params: {},
      nowMs,
      requestId: "probe:secretary",
    });
    expect(request.schema_version).toBe(F2_REQUEST_SCHEMA_VERSION);
    expect(request.request_id).toBe("probe:secretary");
    expect(request.deadline_unix_ms).toBe(nowMs + 20_000);
    expect((request.deadline_unix_ms ?? 0) - nowMs).toBeLessThanOrEqual(
      F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS,
    );
  });

  it("omits deadline on bridge.stop and honors a shorter explicit max", () => {
    const stop = buildBridgeRequest({
      method: "bridge.stop",
      params: {},
      nowMs: 100,
      requestId: "probe:stop",
    });
    expect(stop.deadline_unix_ms).toBeUndefined();
    expect(resolveDeadlineUnixMs(1000, 1500)).toBe(2500);
  });
});
