export interface SynSecretaryTurnProjection {
  turnRef: string;
  clientMessageRef: string;
  state: string;
  errorCode?: string;
  startedAtUtc: string;
  terminalAtUtc?: string;
}

export interface SynCoreSecretaryProjection {
  status: "loading" | "ready" | "unavailable" | "error";
  dailyStatus?: "READY" | "UNAVAILABLE" | "DISABLED";
  dailyWindowId?: string;
  orderedItemRefs: string[];
  historyRef?: string;
  turns: SynSecretaryTurnProjection[];
  error?: string;
}
