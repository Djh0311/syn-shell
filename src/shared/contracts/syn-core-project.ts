export interface SynCoreProjectSummaryProjection {
  projectId: string;
  exactAlias?: string;
  resolverRevision: number;
  summaryStatus: "ready" | "unavailable";
  summaryVersion?: number;
  summaryWatermarkMs?: number;
  factCount?: number;
  unverifiedClaimCount?: number;
  openRunCount?: number;
  stale?: boolean;
}

export interface SynCoreProjectProjection {
  status: "loading" | "ready" | "unavailable" | "error";
  registryRevision?: number;
  projects: SynCoreProjectSummaryProjection[];
  error?: string;
}
