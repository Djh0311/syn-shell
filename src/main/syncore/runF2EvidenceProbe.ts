import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import {
  F2_GLOBAL_SUPERVISOR_IDENTITY_FIELDS,
  F2_SECRETARY_IDENTITY_FIELDS,
  type F2BridgeOkResponse,
  type F2BridgeResponse,
  type F2ExternalRef,
  type F2RegisterStableMemberParams,
  type F2ReadV2Response,
} from "@/shared/contracts/f2-shell-core-bridge";
import type { SynCoreClient } from "./SynCoreClient";

export const SYN_F2_EVIDENCE_DIR_ENV = "SYN_F2_EVIDENCE_DIR";
export const SYN_F2_PROBE_PLAN_ENV = "SYN_F2_PROBE_PLAN";

export interface F2ProbePlan {
  generation: 1 | 2;
  register: F2RegisterStableMemberParams;
  external_refs: F2ExternalRef[];
}

interface NdjsonPair {
  request_method: string;
  request_id: string;
  response: F2BridgeResponse | F2ReadV2Response;
}

function pickFields(
  payload: Record<string, unknown>,
  keys: readonly string[],
): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const key of keys) {
    if (key in payload) {
      out[key] = payload[key];
    }
  }
  return out;
}

function requireOk(
  response: F2BridgeResponse | F2ReadV2Response,
  method: string,
): F2BridgeOkResponse | (F2ReadV2Response & { ok: true }) {
  if (!response.ok) {
    throw new Error(
      `${method} failed: code=${response.code} ${JSON.stringify(response.error ?? {})}`,
    );
  }
  return response;
}

/**
 * Main-process-only F2 evidence probe. Invoked only when both evidence dir
 * and probe plan are explicitly set. Renderer is not involved.
 */
export async function runF2EvidenceProbeIfConfigured(
  client: SynCoreClient,
  env: NodeJS.ProcessEnv = process.env,
): Promise<void> {
  const evidenceDir = env[SYN_F2_EVIDENCE_DIR_ENV]?.trim();
  const planPath = env[SYN_F2_PROBE_PLAN_ENV]?.trim();
  if (!evidenceDir && !planPath) {
    return;
  }
  if (!evidenceDir || !planPath) {
    throw new Error("SYN_F2_EVIDENCE_DIR and SYN_F2_PROBE_PLAN must both be set");
  }

  mkdirSync(evidenceDir, { recursive: true });
  const plan = JSON.parse(readFileSync(planPath, "utf8")) as F2ProbePlan;
  const startedAt = Date.now();
  const pairs: NdjsonPair[] = [];

  try {
    const secretary = requireOk(
      await client.call("role_session.secretary_status", {}),
      "role_session.secretary_status",
    );
    pairs.push({
      request_method: secretary.method,
      request_id: secretary.request_id,
      response: secretary,
    });

    const global = requireOk(
      await client.call("role_session.global_supervisor_status", {}),
      "role_session.global_supervisor_status",
    );
    pairs.push({
      request_method: global.method,
      request_id: global.request_id,
      response: global,
    });

    const register = requireOk(
      await client.call("organization.register_stable_member", plan.register, {
        externalRefs: plan.external_refs,
      }),
      "organization.register_stable_member",
    );
    pairs.push({
      request_method: register.method,
      request_id: register.request_id,
      response: register,
    });

    if (env.SYN_F3_S02_ATTENTION === "1") {
      const attention = requireOk(
        await client.callReadV2("attention.inbox_snapshot", {}),
        "attention.inbox_snapshot",
      );
      pairs.push({
        request_method: attention.method,
        request_id: attention.request_id,
        response: attention,
      });
    }

    if (env.SYN_F3_S03_PROJECTS === "1") {
      const projects = requireOk(
        await client.callReadV2("project.summary_snapshot", {}),
        "project.summary_snapshot",
      );
      pairs.push({
        request_method: projects.method,
        request_id: projects.request_id,
        response: projects,
      });
    }

    if (env.SYN_F3_S04_SECRETARY === "1") {
      const secretaryBrief = requireOk(
        await client.callReadV2("secretary.brief_history_snapshot", {}),
        "secretary.brief_history_snapshot",
      );
      pairs.push({
        request_method: secretaryBrief.method,
        request_id: secretaryBrief.request_id,
        response: secretaryBrief,
      });
    }

    if (env.SYN_F3_S05_AUDIT === "1") {
      const audit = requireOk(
        await client.callReadV2("audit.ledger_snapshot", {}),
        "audit.ledger_snapshot",
      );
      pairs.push({
        request_method: audit.method,
        request_id: audit.request_id,
        response: audit,
      });
    }

    if (plan.generation === 2) {
      if (register.receipt.replayed !== true) {
        throw new Error("generation-2 register must have receipt.replayed=true");
      }
    } else if (register.receipt.replayed !== false) {
      throw new Error("generation-1 register must have receipt.replayed=false");
    }

    const identity = {
      secretary: pickFields(secretary.result.payload, F2_SECRETARY_IDENTITY_FIELDS),
      global_supervisor: pickFields(global.result.payload, F2_GLOBAL_SUPERVISOR_IDENTITY_FIELDS),
      register_record: register.result.payload.member ?? null,
      register_receipt: register.receipt,
    };

    const ready = {
      ok: true,
      generation: plan.generation,
      pid: process.pid,
      elapsedMs: Date.now() - startedAt,
      request_ids: pairs.map((pair) => pair.request_id),
    };

    writeFileSync(
      join(evidenceDir, `gen${plan.generation}-pairs.ndjson`),
      `${pairs.map((pair) => JSON.stringify(pair)).join("\n")}\n`,
    );
    writeFileSync(
      join(evidenceDir, `gen${plan.generation}-identity.json`),
      `${JSON.stringify(identity, null, 2)}\n`,
    );
    writeFileSync(
      join(evidenceDir, `gen${plan.generation}-ready.json`),
      `${JSON.stringify(ready, null, 2)}\n`,
    );
    console.log(`[syncore] F2 evidence probe generation ${plan.generation} ready`);
  } catch (error) {
    const failed = {
      ok: false,
      generation: plan.generation,
      elapsedMs: Date.now() - startedAt,
      error: error instanceof Error ? error.message : String(error),
      pairs,
    };
    writeFileSync(
      join(evidenceDir, `gen${plan.generation}-ready.json`),
      `${JSON.stringify(failed, null, 2)}\n`,
    );
    throw error;
  }
}
