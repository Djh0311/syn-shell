export interface SynAuditLedgerEntry {
  eventId: string;
  eventType: string;
  targetRef?: string;
  createdAt?: string;
}

export interface SynAuditBridgeConfig {
  transport: string;
  readOnly: boolean;
  invocationClass: string;
  contractId: string;
  method: string;
}

export interface SynCoreAuditProjection {
  status: "loading" | "ready" | "unavailable" | "error";
  revision: number;
  entries: SynAuditLedgerEntry[];
  bridgeConfig?: SynAuditBridgeConfig;
  error?: string;
}
