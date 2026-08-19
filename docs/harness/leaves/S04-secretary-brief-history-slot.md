# S04 - Secretary brief and conversation history slot

Status: `CURRENT / CONSTRUCTION_OPEN`

Implementer: Codex fallback while Grok is unavailable; keep the fallback
limited to this leaf's exact write surface.

## Goal

Expose the existing core-owned Secretary daily brief and scrubbed conversation
history in the existing Home/secretary surface. The main process remains the
only client owner. This slice has no send action, no model/provider call, and
no new navigation.

## Allowed write surface

- Syn core Secretary daily-report and conversation read projection plus a new
  v2 read addendum
- shell typed bridge client/projection and main-local IPC wiring
- the existing Home/secretary surface and direct tests
- affected locale catalogs
- bounded isolated smoke evidence and S04 Harness records

## Done standard

1. A v2 read-only Secretary brief/history method uses only core-local reads,
   returns scrubbed references/statuses without message bodies, and has empty
   params with stable error examples; F2 v1 and prior v2 addenda stay fixed.
2. The main process exposes loading, ready, unavailable, and error states; no
   renderer spawn, stdio access, persistence, send command, provider, or model
   path is added.
3. The existing Home/secretary surface visibly consumes the projection with
   focused tests and unchanged quick-composer behavior.
4. A normal-hook product commit, production build, and two-generation isolated
   no-account screenshot/NDJSON evidence are recorded.

## Not allowed

No message send, provider/model/credential calls, external writes, new
navigation, compatibility identifiers, protected supervisor/backend paths,
push, or S05 implementation.
