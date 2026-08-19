export interface SynAttentionItemProjection {
  readonly id: string;
  readonly status: string;
  readonly priorityRank: number;
  readonly priorityReason: string;
  readonly dueAtUtc: string | null;
  readonly receivedAtUtc: string | null;
  readonly lastSourceChangeAtUtc: string | null;
  readonly scrubbedSummaryRef: string | null;
  readonly revision: number | null;
}

export interface SynCoreAttentionProjection {
  readonly bridge: "ready" | "unavailable" | "error";
  readonly scopeSourceWatermark: string | null;
  readonly inboxItems: readonly SynAttentionItemProjection[];
  readonly openLoops: readonly SynAttentionItemProjection[];
  readonly observedAt: number;
  readonly error?: string;
}
