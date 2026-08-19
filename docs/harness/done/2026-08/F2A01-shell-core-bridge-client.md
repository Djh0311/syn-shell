# F2A01 shell-core bridge client

Stage: `shell-F2` shell-core bridge client

Goal: the shell, via a main-process `SynCoreClient`, starts a real Syn
`__syn_bridge` child, reads secretary and global-supervisor identity,
writes one stable-member registration, then after the shell process is
destroyed and rebuilt against the same app-data root, core restores that
write and role context. The shell holds no local replica that
participates.

Status: construction closed and archived 2026-08-19. This file is no
longer a current leaf. Independent F2 acceptance is a later director
kickoff and is not claimed here.

Source receipt: 2026-08-19 director kickoff “F2 壳侧 Kickoff（syn-shell
仓库，shell-F2，一轮完成）”.

Contract authority (read-only from Syn-core):
`/home/synadmin/workspace/syn/docs/contracts/f2-shell-core-bridge-v1.md`
at product submit `b0f7dde`. Implement from that text only; do not guess
from Syn Rust sources. A contract gap or contradiction with measured
behavior is a stop, not a bypass.

## Predeclared write surface

This leaf may change only:

- `docs/harness/plan.md`
- `docs/harness/stages/shell-F2.md`
- `docs/harness/leaves/F2A01-shell-core-bridge-client.md` (this file;
  archived atomically at closeout)
- `docs/harness/checks.json`
- `docs/harness/reports/F2A01-*`
- `src/main/syncore/**`
- `src/shared/contracts/f2-shell-core-bridge.ts`
- `src/shared/contracts.ts` (re-export the F2 mirror only)
- `src/main/main.ts` (main-process wire-up of `SynCoreClient` only;
  no renderer spawn, no SQLite/supervisor/adapter/git/PR/GitHub edits)
- `scripts/f2-isolated-electron-smoke.mjs`
- `.gitignore` (scratch exclusion for `.f2-isolated/`)
- tests that assert `SynCoreClient` / F2 typed-mirror behavior only

`docs/harness/authorization.json` remains
`{"schemaVersion":1,"authorized":false}` and is not rewritten.

## Not allowed to touch

- Any file under `/home/synadmin/workspace/syn`
- Compatibility identifiers: `com.lightcode.app`, `.poracode` data
  directory, `PORACODE_*`, `data-poracode-*`, `@poracode/*`
- `src/supervisor/**`
- agent adapters
- git/PR and GitHub plugin paths
- existing shell SQLite schema/logic
- F3 UI page rebuild or slot replacement
- F4 ExecutionGrant / completion
- real providers, credentials, external network business writes, models
- remotes, push, merge, tag, release

## Done standard

1. New offline `cargo build --offline` of Syn-core at `b0f7dde` or a
   descendant HEAD that contains it (`b33038e` is allowed). Record
   source SHA and binary path. Do not reuse
   `/tmp/f2-accept-target-629e4b2`.
2. `src/main/syncore/SynCoreClient.ts` spawns
   `<core-binary> __syn_bridge <contract CLI>` from the main process,
   NDJSON line IO, SupervisorClient-shaped lifecycle. Renderer never
   spawns and never touches stdio. Client generates `request_id` and
   `deadline_unix_ms` (`now + ≤30000`). Binary path, app-data-root
   (last component `local.codex.governance.workbench`), index/tasks
   seeds, and project locator are all explicit config: no search, no
   built-in defaults.
3. Typed mirror under `src/shared/contracts/` with file header pinning
   contract path, measured SHA-256, and syn commit `b0f7dde`. Types and
   constants only.
4. Real evidence, no mock:
   - new empty app-data root whose last component is
     `local.codex.governance.workbench`
   - isolated no-account Electron window + bound screenshot (F0/F1
     convention)
   - three v1 methods each succeed once through `SynCoreClient`;
     `organization.register_stable_member` uses a new `member_id` and
     records the receipt
   - destroy the **shell** process (not a core-SIGKILL test); full
     shell restart; re-spawn the bridge at the same app-data root
   - same-key replay → `replayed=true` and byte-identical record
   - secretary / global-supervisor identity fields match pre-destroy
   - NDJSON pairs, screenshots, destroy/rebuild timeline under
     `docs/harness/reports/` (not `/tmp` only)
5. Honest unproven: core mid-write crash recovery, SIGKILL core, UI
   pages, F3/F4.

## Negative claims (must remain true)

- F3/F4 are not started
- Compatibility identifiers are not migrated
- Shell thread/desktop/pairing ids are not Syn identity
- Receipt / bridge response fields are not written as shell-side
  identity truth or shell SQLite facts
- No real provider, credential, model, or packaged release is claimed

## Closeout (2026-08-19)

Construction done standard met. Formal record:
`docs/harness/reports/F2A01-shell-core-bridge-client.md`.

This archive does not constitute independent F2 acceptance.
Authorization remains `{"schemaVersion":1,"authorized":false}`.
