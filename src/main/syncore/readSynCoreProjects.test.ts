import { describe, expect, it, vi } from "vitest";
import { readSynCoreProjects } from "./readSynCoreProjects";

describe("readSynCoreProjects", () => {
  it("projects only scrubbed registry and summary fields", async () => {
    const callReadV2 = vi.fn<() => Promise<unknown>>().mockResolvedValue({
      schema_version: "syn.f2.shell-core-bridge.response.v2",
      request_id: "project:1",
      method: "project.summary_snapshot",
      ok: true,
      code: "F2_OK",
      result: {
        result_kind: "project_summary_snapshot",
        payload: {
          registry_revision: 4,
          projects: [
            {
              project_id: "project:1",
              exact_alias: "alpha",
              resolver_revision: 1,
              summary_status: "ready",
              summary_version: 2,
              summary_watermark_ms: 100,
              fact_count: 3,
              unverified_claim_count: 1,
              open_run_count: 0,
              stale: false,
              source_refs: [{ source_id: "must-not-cross" }],
              project_root: "/must-not-cross",
            },
          ],
        },
        receipt: { idempotency_key: null, replayed: false, external_refs: [] },
      },
    });
    const result = await readSynCoreProjects({
      running: true,
      callReadV2,
    } as never);
    expect(result).toEqual({
      status: "ready",
      registryRevision: 4,
      projects: [
        {
          projectId: "project:1",
          exactAlias: "alpha",
          resolverRevision: 1,
          summaryStatus: "ready",
          summaryVersion: 2,
          summaryWatermarkMs: 100,
          factCount: 3,
          unverifiedClaimCount: 1,
          openRunCount: 0,
          stale: false,
        },
      ],
    });
    expect(callReadV2).toHaveBeenCalledWith("project.summary_snapshot", {});
  });

  it("fails closed when the core is unavailable or rejects", async () => {
    await expect(readSynCoreProjects({ running: false } as never)).resolves.toEqual({
      status: "unavailable",
      projects: [],
    });
    await expect(
      readSynCoreProjects({
        running: true,
        callReadV2: vi.fn<() => Promise<unknown>>().mockRejectedValue(new Error("core rejected")),
      } as never),
    ).resolves.toMatchObject({ status: "error", projects: [], error: "core rejected" });
  });
});
