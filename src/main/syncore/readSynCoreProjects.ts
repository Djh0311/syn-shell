import type {
  SynCoreProjectProjection,
  SynCoreProjectSummaryProjection,
} from "@/shared/contracts/syn-core-project";
import type { F2ReadV2Response } from "@/shared/contracts/f2-shell-core-bridge";
import type { SynCoreClient } from "./SynCoreClient";

function boundedError(error: unknown): string {
  return (error instanceof Error ? error.message : String(error)).slice(0, 240);
}

function projectRows(payload: Record<string, unknown>): SynCoreProjectSummaryProjection[] {
  if (!Array.isArray(payload.projects))
    throw new Error("project.summary_snapshot returned invalid projects");
  return payload.projects.map((raw): SynCoreProjectSummaryProjection => {
    if (!raw || typeof raw !== "object")
      throw new Error("project.summary_snapshot returned invalid project");
    const row = raw as Record<string, unknown>;
    if (typeof row.project_id !== "string" || typeof row.resolver_revision !== "number") {
      throw new Error("project.summary_snapshot returned incomplete project");
    }
    const summaryStatus = row.summary_status === "ready" ? "ready" : "unavailable";
    return {
      projectId: row.project_id,
      ...(typeof row.exact_alias === "string" ? { exactAlias: row.exact_alias } : {}),
      resolverRevision: row.resolver_revision,
      summaryStatus,
      ...(typeof row.summary_version === "number" ? { summaryVersion: row.summary_version } : {}),
      ...(typeof row.summary_watermark_ms === "number"
        ? { summaryWatermarkMs: row.summary_watermark_ms }
        : {}),
      ...(typeof row.fact_count === "number" ? { factCount: row.fact_count } : {}),
      ...(typeof row.unverified_claim_count === "number"
        ? { unverifiedClaimCount: row.unverified_claim_count }
        : {}),
      ...(typeof row.open_run_count === "number" ? { openRunCount: row.open_run_count } : {}),
      ...(typeof row.stale === "boolean" ? { stale: row.stale } : {}),
    };
  });
}

export async function readSynCoreProjects(
  client: SynCoreClient | null,
): Promise<SynCoreProjectProjection> {
  if (!client?.running) return { status: "unavailable", projects: [] };
  try {
    const response = (await client.callReadV2("project.summary_snapshot", {})) as F2ReadV2Response;
    if (!response.ok)
      throw new Error(`${response.code}: ${response.error?.message ?? "core rejected"}`);
    if (response.result.result_kind !== "project_summary_snapshot") {
      throw new Error("project.summary_snapshot returned unexpected result");
    }
    const payload = response.result.payload;
    const registryRevision = payload.registry_revision;
    if (typeof registryRevision !== "number")
      throw new Error("project.summary_snapshot returned invalid revision");
    return { status: "ready", registryRevision, projects: projectRows(payload) };
  } catch (error) {
    const message = boundedError(error);
    return { status: "error", projects: [], error: message };
  }
}
