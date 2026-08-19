# S02 - Attention and inbox slot

Status: `CURRENT / CONSTRUCTION_OPEN`

## Goal

Expose the core's read-only attention/inbox projection in the existing Home
Attention/inbox slot. The main process remains the only Syn-core client owner;
the renderer consumes a typed read-only projection in memory and keeps the
existing navigation and quick-composer behavior unchanged.

S02 also includes the narrowly named CLI preflight correction: reject an
`--app-data-root` whose basename is not the canonical identity before core
startup, report `F2_CLI_APP_DATA_ROOT_IDENTITY`, add its CLI contract table row,
and add exactly one fixture case.

## Allowed write surface

- Syn core CLI argument validation and its focused tests only
- the F2 bridge CLI contract table row for the basename identity error
- the F2 bridge fixture and its exact-one new case/test body
- shell main-process read-only attention/inbox client/projection wiring
- shell typed main-local IPC registration and handler wiring
- the existing Home Attention/inbox slot and its direct tests
- affected locale catalogs
- bounded isolated smoke evidence and S02 Harness records

## Done standard

1. The core-side attention/inbox read expansion is a typed read-only method in
   a new v2 read addendum; F2 v1正文 and manifest stay unchanged. Every input
   field has a stable error code/example and the method is `CORE_LOCAL_NO_PROVIDER`.
2. The CLI basename preflight runs before ordinary core startup, emits exactly
   `F2_CLI_APP_DATA_ROOT_IDENTITY`, and its contract table row plus one named
   fixture case/test are present and green.
3. The shell main process owns the client and exposes only a filtered
   read-only projection. Renderer code does not spawn, read stdio, persist
   bridge responses, or own coordination truth.
4. The existing Home Attention/inbox slot visibly consumes loading, ready,
   unavailable, and error states with focused tests, a normal-hook commit,
   production build, and two isolated no-account generations of evidence.

## Not allowed

No provider/model/credential calls, no renderer process ownership, no external
business writes, no new navigation, no changes to protected supervisor or
backend paths, no compatibility identifier changes, no push, and no S03-S05
implementation. Do not alter F2 v1 method prose or `manifest.v1.json`.
