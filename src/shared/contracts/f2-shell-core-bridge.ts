/**
 * Typed mirror of the frozen F2 shell-core bridge contract.
 *
 * Contract authority:
 *   /home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v1.md
 * Contract SHA-256 (sha256sum):
 *   b16caf4b1cb9ca42b2b2c66851db6585c28ece01ebe806cc8ee63281e751705b
 * Syn product commit: 0623092
 *
 * Types and constants only. This file is not the contract prose.
 */

export const F2_CONTRACT_ID = "f2-shell-core-bridge-v1" as const;
export const F2_CONTRACT_PATH =
  "/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v1.md" as const;
export const F2_CONTRACT_PRODUCT_COMMIT = "0623092" as const;
export const F2_CONTRACT_SHA256 =
  "b16caf4b1cb9ca42b2b2c66851db6585c28ece01ebe806cc8ee63281e751705b" as const;
export const F2_READ_V2_CONTRACT_PATH =
  "/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v2-read-addendum.md" as const;
export const F2_READ_V2_CONTRACT_PRODUCT_COMMIT = "dda5141" as const;
export const F2_READ_V2_CONTRACT_SHA256 =
  "00f39ab9404c64f87f99a69a7bd5e238906e039b27f88e224f177e80197b21a4" as const;
export const F2_READ_V2_PROJECT_CONTRACT_PATH =
  "/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v2-project-addendum.md" as const;
export const F2_READ_V2_PROJECT_CONTRACT_PRODUCT_COMMIT = "84f3708" as const;
export const F2_READ_V2_PROJECT_CONTRACT_SHA256 =
  "de3de4eba89dc172df2f6a4120ad8c15bbe54b92f304769484e23e3786d70d81" as const;
export const F2_READ_V2_SECRETARY_CONTRACT_PATH =
  "/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v2-secretary-addendum.md" as const;
export const F2_READ_V2_SECRETARY_CONTRACT_PRODUCT_COMMIT = "c59525a" as const;
export const F2_READ_V2_SECRETARY_CONTRACT_SHA256 =
  "84cd3277d11b841bb7aa560f7e36255d9643c2d557d98c4cab124a32a26f3ce2" as const;
export const F2_READ_V2_AUDIT_CONTRACT_PATH =
  "/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v2-audit-addendum.md" as const;
export const F2_READ_V2_AUDIT_CONTRACT_PRODUCT_COMMIT = "8a5558b" as const;
export const F2_READ_V2_AUDIT_CONTRACT_SHA256 =
  "0fcad72d192e296d061e45e3bec08d00eb67394de119120ef7d26e5372ae738b" as const;

export const F2_REQUEST_SCHEMA_VERSION = "syn.f2.shell-core-bridge.request.v1" as const;
export const F2_RESPONSE_SCHEMA_VERSION = "syn.f2.shell-core-bridge.response.v1" as const;
export const F2_READ_V2_REQUEST_SCHEMA_VERSION = "syn.f2.shell-core-bridge.request.v2" as const;
export const F2_READ_V2_RESPONSE_SCHEMA_VERSION = "syn.f2.shell-core-bridge.response.v2" as const;

export const F2_APP_DATA_ROOT_LAST_COMPONENT = "local.codex.governance.workbench" as const;
export const F2_ABSOLUTE_MAX_REQUEST_TIMEOUT_MS = 30_000 as const;
export const F2_MAX_EXTERNAL_REFS = 8 as const;
export const F2_MAX_REQUEST_ID_BYTES = 160 as const;
export const F2_MAX_IDEMPOTENCY_KEY_BYTES = 512 as const;

export const F2_DOMAIN_METHODS = [
  "role_session.secretary_status",
  "role_session.global_supervisor_status",
  "organization.register_stable_member",
] as const;

export const F2_TRANSPORT_METHOD_STOP = "bridge.stop" as const;

export type F2DomainMethod = (typeof F2_DOMAIN_METHODS)[number];
export type F2BridgeMethod = F2DomainMethod | typeof F2_TRANSPORT_METHOD_STOP;
export const F2_READ_V2_METHODS = [
  "attention.inbox_snapshot",
  "project.summary_snapshot",
  "secretary.brief_history_snapshot",
  "audit.ledger_snapshot",
] as const;
export type F2ReadV2Method = (typeof F2_READ_V2_METHODS)[number];

export const F2_EXTERNAL_REF_KINDS = ["thread_id", "desktop_id", "pairing_id"] as const;
export type F2ExternalRefKind = (typeof F2_EXTERNAL_REF_KINDS)[number];

export const F2_FORBIDDEN_AUTHORITY_KEYS = [
  "actor_id",
  "owner_id",
  "owner_ref",
  "role",
  "role_ref",
  "scope",
  "scope_ref",
  "permission",
  "permission_snapshot_ref",
  "provider",
  "provider_handle",
  "model",
  "project_path",
  "project_root",
  "project_locator",
  "role_session_id",
  "session_id",
  "workflow_state_path",
  "index_path",
  "tasks_path",
  "app_data_root",
  "host",
  "timestamp",
] as const;

export type F2ForbiddenAuthorityKey = (typeof F2_FORBIDDEN_AUTHORITY_KEYS)[number];

export const F2_STABLE_ERROR_CODES = [
  "F2_PARSE_ERROR",
  "F2_INVALID_REQUEST",
  "F2_PROTOCOL_MISMATCH",
  "F2_FORBIDDEN_AUTHORITY_INPUT",
  "F2_UNKNOWN_METHOD",
  "F2_DEADLINE_EXPIRED",
  "F2_DEADLINE_TOO_FAR",
  "F2_INVALID_IDEMPOTENCY_KEY",
  "F2_IDEMPOTENCY_CONFLICT",
  "F2_CORE_REJECTED",
  "F2_CORE_REJECTED_UNCLASSIFIED",
  "F2_INTERNAL_PANIC",
] as const;

export type F2StableErrorCode = (typeof F2_STABLE_ERROR_CODES)[number];

export const F2_OK = "F2_OK" as const;
export const F2_STOP_ACKNOWLEDGED = "F2_STOP_ACKNOWLEDGED" as const;

export const F2_IDENTITY_EVIDENCE_KIND = "EXPLICIT_IDENTITY_CONTRACT" as const;
export const F2_STABLE_MEMBER_CONTRACT_KIND = "syn.m6.org.stable-member-identity/v1" as const;

export const F2_RESULT_KINDS = [
  "secretary_role_session_status",
  "global_supervisor_role_session_status",
  "stable_member_registration",
  "stop",
] as const;

export type F2ResultKind = (typeof F2_RESULT_KINDS)[number];

export interface F2ExternalRef {
  kind: F2ExternalRefKind;
  value: string;
}

export interface F2BridgeReceipt {
  idempotency_key: string | null;
  replayed: boolean;
  external_refs: F2ExternalRef[];
}

export interface F2BridgeRequestEnvelope<P = Record<string, never>> {
  schema_version: typeof F2_REQUEST_SCHEMA_VERSION;
  request_id: string;
  method: F2BridgeMethod;
  deadline_unix_ms?: number;
  params: P;
  external_refs?: F2ExternalRef[];
}

export interface F2BridgeError {
  code: F2StableErrorCode | typeof F2_STOP_ACKNOWLEDGED | string;
  core_code?: string;
  message?: string;
}

export interface F2TypedResult<K extends F2ResultKind = F2ResultKind> {
  result_kind: K;
  payload: Record<string, unknown>;
}

export interface F2BridgeOkResponse {
  schema_version: typeof F2_RESPONSE_SCHEMA_VERSION;
  request_id: string;
  method: F2BridgeMethod;
  ok: true;
  code: typeof F2_OK | typeof F2_STOP_ACKNOWLEDGED;
  result: F2TypedResult;
  receipt: F2BridgeReceipt;
}

export interface F2BridgeErrorResponse {
  schema_version: typeof F2_RESPONSE_SCHEMA_VERSION;
  request_id: string;
  method: F2BridgeMethod;
  ok: false;
  code: F2StableErrorCode | string;
  error: F2BridgeError;
  receipt?: F2BridgeReceipt;
}

export type F2BridgeResponse = F2BridgeOkResponse | F2BridgeErrorResponse;

export interface F2ReadV2RequestEnvelope<P = Record<string, never>> {
  schema_version: typeof F2_READ_V2_REQUEST_SCHEMA_VERSION;
  request_id: string;
  method: F2ReadV2Method;
  deadline_unix_ms: number;
  params: P;
  external_refs?: F2ExternalRef[];
}

export interface F2ReadV2TypedResult {
  result_kind:
    | "attention_inbox_snapshot"
    | "project_summary_snapshot"
    | "secretary_brief_history_snapshot"
    | "audit_ledger_snapshot";
  payload: Record<string, unknown>;
}

export interface F2ReadV2OkResponse {
  schema_version: typeof F2_READ_V2_RESPONSE_SCHEMA_VERSION;
  request_id: string;
  method: F2ReadV2Method;
  ok: true;
  code: typeof F2_OK;
  result: F2ReadV2TypedResult;
  receipt: F2BridgeReceipt;
}

export interface F2ReadV2ErrorResponse {
  schema_version: typeof F2_READ_V2_RESPONSE_SCHEMA_VERSION;
  request_id: string;
  method: F2ReadV2Method;
  ok: false;
  code: F2StableErrorCode | string;
  error: F2BridgeError;
  receipt?: F2BridgeReceipt;
}

export type F2ReadV2Response = F2ReadV2OkResponse | F2ReadV2ErrorResponse;
export type SynCoreBridgeResponse = F2BridgeResponse | F2ReadV2Response;

export type F2EmptyParams = Record<string, never>;

export interface F2StableMemberIdentityEvidence {
  kind: typeof F2_IDENTITY_EVIDENCE_KIND;
  contract_kind: typeof F2_STABLE_MEMBER_CONTRACT_KIND;
  identity_contract_ref: string;
  source_record_ref: string;
  source_revision: number;
  observed_at: number;
  explicit_human_command: true;
}

export interface F2RegisterStableMemberParams {
  member_id: string;
  display_name_ref: string;
  identity_evidence: F2StableMemberIdentityEvidence;
  scope_assignments: [];
  role_assignments: [];
  /** v1 requires []; non-empty → F2_FORBIDDEN_AUTHORITY_INPUT */
  capability_permission_refs: [];
  memory_refs: [];
  /** v1 requires []; non-empty → F2_FORBIDDEN_AUTHORITY_INPUT */
  contact_bindings: [];
  idempotency_key: string;
}

export const F2_SECRETARY_IDENTITY_FIELDS = [
  "host",
  "session_state",
  "session_revision",
  "actor_id",
  "role_ref",
  "scope_ref",
  "current_object_ref",
  "execution_channel",
  "permission_snapshot_ref",
  "owner_fingerprint",
] as const;

export const F2_GLOBAL_SUPERVISOR_IDENTITY_FIELDS = [
  "availability",
  "state",
  "scope_kind",
  "read_only",
  "project_write_capability",
  "provider_handle_authorizes",
] as const;
