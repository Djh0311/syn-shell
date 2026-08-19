export interface SynCoreStatusProjection {
  readonly bridge: "ready" | "unavailable" | "error";
  readonly secretary: {
    readonly host: string | null;
    readonly sessionState: string | null;
    readonly sessionRevision: number | null;
  } | null;
  readonly globalSupervisor: {
    readonly availability: string | null;
    readonly state: string | null;
    readonly readOnly: boolean | null;
    readonly projectWriteCapability: boolean | null;
  } | null;
  readonly observedAt: number;
  readonly error?: string;
}
