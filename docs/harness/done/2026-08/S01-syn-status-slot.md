# S01 - Syn status slot

Status: `ACCEPTED / INDEPENDENT_PASS`

## Goal

Render Syn secretary and global-supervisor status in the existing Home view
slot. The main process owns the Syn-core child and exposes a small read-only
projection over typed IPC; the renderer only consumes that projection in
memory.

## Allowed write surface

- `src/main/main.ts` (main-process Syn-core lifecycle wiring only)
- `src/main/ipc/localHandlers.ts`
- `src/main/syncore/readSynCoreStatus.ts`
- `src/main/syncore/readSynCoreStatus.test.ts`
- `src/shared/contracts/syn-core-status.ts`
- `src/shared/ipc/procedureMap.ts`
- `src/shared/ipc/procedures/app.ts`
- `src/renderer/views/HomeView.tsx`
- `src/renderer/locales/*/messages.po`
- `scripts/f2-isolated-electron-smoke.mjs` (bounded evidence setup only)
- `docs/harness/plan.md`
- `docs/harness/stages/shell-F3.md`
- `docs/harness/leaves/S01-syn-status-slot.md`
- `docs/harness/reports/F3S01-*`
- tests directly covering the projection or IPC registration

## Done standard

1. The projection calls only `role_session.secretary_status` and
   `role_session.global_supervisor_status`, fails closed when the client is
   absent or rejects, and does not cross identity/path/provider fields.
2. A typed main-local IPC procedure is reachable from the real Electron
   entrypoint. Renderer code never spawns Syn-core, reads stdio, or persists
   the response.
3. The existing Home navigation slot visibly consumes the projection with
   connected, unavailable, error, and refresh states; no second navigation is
   introduced. Labels are present in the locale catalogs.
4. Projection tests, the normal commit hook, production build/typecheck, and
   the existing full smoke runner pass. Evidence contains two generations,
   three v1 NDJSON methods, matching replay records, and two screenshots that
   visibly show the connected status slot.

## Not allowed

F2 contract prose/manifest changes, new core methods, renderer process ownership,
supervisor/adapter/SQLite changes, provider/model/credential calls, real
business writes, compatibility identifiers, push, or S02-S05 implementation.

## Candidate

- syn-shell implementation: `b0fc42cb`
- evidence: `docs/harness/reports/F3S01-isolated-app-evidence/`

## Independent checkpoint repair

The first isolated S01 checkpoint returned `FAIL` only for localization. The
bounded repair localized the refresh control and all eight status labels in
the twelve non-English catalogs. The second independent checkpoint passed at
candidate `e1a89916` and releases S02 only.

## Acceptance

- implementation/repair: `a766183b`
- refreshed evidence: `e1a89916`
- independent verdict: `/tmp/syn-f3-s01-gates/verdicts/stage-15-f3-s01-20260820-0447.verdict.md`
- accepted: `2026-08-20`, seven checks PASS; S02 released, S03-S05 remain closed
