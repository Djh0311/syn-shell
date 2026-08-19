# F2A01 shell-core bridge client — evidence

Date: 2026-08-19
Leaf: `F2A01-shell-core-bridge-client`
Stage: `shell-F2`
Status: **CONSTRUCTION_CLOSED / AWAITING_INDEPENDENT_F2_ACCEPTANCE**
This file does not close independent F2 acceptance, does not start F3/F4,
and does not claim a packaged release.

## Harness

- Sister-tree standalone Harness only. Syn-core was not written.
- Authorization remains the closed two-field JSON
  (`{"schemaVersion":1,"authorized":false}`).
- Source receipt: 2026-08-19 director kickoff that explicitly started
  shell-F2. Plan text “Do not start F2 or any later stage” was replaced
  by the open `shell-F2` / `F2A01` chain, then this leaf was archived
  after the done standard passed.
- Current leaf after this archive: **none**. Stage `shell-F2` remains
  the construction record; independent F2 acceptance (including the two
  Syn-core rounds) is a later director kickoff.

## Product

Main-process Syn-core bridge client only:

- `src/main/syncore/SynCoreClient.ts` holds the child process, spawns
  `<core-binary> __syn_bridge` with the contract CLI, and speaks NDJSON
  line IO. Renderer does not spawn and does not touch stdio.
- Explicit config only: `SYN_CORE_BINARY`, `SYN_CORE_APP_DATA_ROOT`
  (last component `local.codex.governance.workbench`),
  `SYN_CORE_INDEX_SEED`, `SYN_CORE_TASKS_SEED`,
  `SYN_CORE_ROLE_SESSION_PROJECT_LOCATOR`, optional
  `SYN_CORE_MAX_REQUEST_TIMEOUT_MS` in `1..=30000`. No path search, no
  built-in defaults. Ordinary launches without that set do not start
  the bridge.
- Client generates `request_id` and `deadline_unix_ms` (`now + ≤30000`).
- Typed mirror: `src/shared/contracts/f2-shell-core-bridge.ts`, header
  pinned to the contract path, SHA-256
  `d10f00447f980ede6381981e7270a5de854198ad4c9c6cb945abf0a252a1f3a9`,
  and syn product commit `b0f7dde`.
- Isolated evidence runner:
  `scripts/f2-isolated-electron-smoke.mjs`.

Compatibility identifiers unchanged: `com.lightcode.app`, `.poracode`
data dir, `PORACODE_*`, `data-poracode-*`, `@poracode/*`.
`src/supervisor`, agent adapters, git/PR, GitHub plugins, and shell
SQLite logic were not edited. Shell thread/desktop/pairing ids appear
only in `external_refs` and are echoed only on the receipt.

## Evidence

Executed on WSL2 `DESKTOP-FRK8K62` with Node v24.19.0 + pnpm 11.19.0.

Core binary (new offline build, not `/tmp/f2-accept-target-629e4b2`):

| Field            | Value                                                               |
| ---------------- | ------------------------------------------------------------------- |
| Source SHA       | `b33038e814828bfd7cdab97c54bc3b8760376624` (contains `b0f7dde`)     |
| Command          | `CARGO_TARGET_DIR=/tmp/f2-shell-core-b33038e cargo build --offline` |
| Path             | `/tmp/f2-shell-core-b33038e/debug/codex-governance-workbench`       |
| SHA-256          | `39d544ca8dccf0c8c8c6e5101a5e76a790d01d1d6ec560ce72cd48a41f30c351`  |
| Size             | 443415584 bytes                                                     |
| Syn tree written | no                                                                  |

| Check                                                                                                                                                | Result                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Targeted vitest `src/main/syncore`                                                                                                                   | PASS, 7 tests. **Unit only; not real-process evidence.**                                                                                                                                                                                                                                          |
| `pnpm run typecheck`                                                                                                                                 | **Not a pass for the whole tree.** F2 files are clean. Remaining errors are pre-existing `@poracode/codex-protocol` generated-module / `src/supervisor/agents/codex/**` leftovers. Not claimed as F2 proof.                                                                                       |
| `pnpm run build`                                                                                                                                     | PASS                                                                                                                                                                                                                                                                                              |
| Isolated empty core root `…/local.codex.governance.workbench`                                                                                        | PASS                                                                                                                                                                                                                                                                                              |
| Isolated no-account Electron window gen1 + gen2                                                                                                      | PASS — CDP titles `Syn` then `index.html`; renderer `dist/renderer/index.html`; screenshots bound below                                                                                                                                                                                           |
| Three v1 methods through `SynCoreClient`                                                                                                             | PASS — each `ok=true` / `F2_OK` once on a fresh root                                                                                                                                                                                                                                              |
| New member write                                                                                                                                     | PASS — `member_f2a01_shell`, receipt `replayed=false`, `directory_is_authority=false`                                                                                                                                                                                                             |
| Kill **shell** (SIGTERM Electron pid 2415475), wipe shell HOME/`PORACODE_BASE_DIR`, restart shell pid 2416038, re-spawn bridge on the same core root | PASS — timeline in `timeline.json`. This is not a core-SIGKILL test.                                                                                                                                                                                                                              |
| Same-key replay                                                                                                                                      | PASS — `receipt.replayed=true`; member record SHA-256 identical `c426d34e87faa0e5cc491cf61cf2c0ad2f5ebb95ab9773db723fd9f68d0af3f6`                                                                                                                                                                |
| Secretary / global-supervisor identity after rebuild                                                                                                 | PASS — `host=SECRETARY`, `session_state=ACTIVE`, `session_revision=1`, same `actor_id` / `role_ref` / `scope_ref` / `owner_fingerprint`; global `availability=ready`, `state=ACTIVE`, `scope_kind=GLOBAL`, `read_only=true`, `project_write_capability=false`, `provider_handle_authorizes=false` |
| `pnpm run server` / `relay` / dist / real accounts / models                                                                                          | **NOT_EXECUTED**                                                                                                                                                                                                                                                                                  |

Bound evidence (not `/tmp` only):

- `docs/harness/reports/F2A01-isolated-app-evidence/launcher-receipt.json`
- `docs/harness/reports/F2A01-isolated-app-evidence/gen1-pairs.ndjson`
- `docs/harness/reports/F2A01-isolated-app-evidence/gen2-pairs.ndjson`
- `docs/harness/reports/F2A01-isolated-app-evidence/gen1-identity.json`
- `docs/harness/reports/F2A01-isolated-app-evidence/gen2-identity.json`
- `docs/harness/reports/F2A01-isolated-app-evidence/timeline.json`
- `docs/harness/reports/F2A01-isolated-app-evidence/window-gen1.png` SHA-256 `48c5c93099c2824df91a0f5e1eb99bf8c7ac871c9b8dcbe56445fc76d96e5c3e`
- `docs/harness/reports/F2A01-isolated-app-evidence/window-gen2.png` SHA-256 `32bf00db1188055849f7e8a24efb9803622a42d97430522e8a0ba9e50799d80c`
- `docs/harness/reports/F2A01-build-and-bridge-receipt.json`

The write and role context after shell destroy came from the core
app-data root via a newly spawned `__syn_bridge`. The second
generation used a wiped shell HOME and wiped `PORACODE_BASE_DIR`.
Shell thread/desktop/pairing values appear only in
`receipt.external_refs` and were not written as shell SQLite facts.

### Not proven

- Core process mid-write crash recovery
- SIGKILL of the core process / replacement-core recovery as a
  dedicated crash test
- UI page rebuild or slot replacement (F3)
- ExecutionGrant / completion (F4)
- Real provider, credentials, model invocation, external network
  business write
- Windows packaged build or a published release
- Whole-tree `pnpm run typecheck` (pre-existing protocol-codegen gap)

## Carrier

- Working copy on local `master` in `/home/synadmin/workspace/syn-shell`.
  This report does not create a git commit by itself.
- Syn-core remains read-only. Isolated cargo target
  `/tmp/f2-shell-core-b33038e` is a build artifact, not a syn working-tree
  change.
- No push, merge, tag, or release.

## Negative claims (remain true)

- F3/F4 are not started
- Compatibility identifiers are not migrated
- Receipt / bridge response fields are not shell-side identity truth
- No real account, provider, remote pairing, or packaged release
