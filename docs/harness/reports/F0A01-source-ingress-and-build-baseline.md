# F0A01 source-ingress and build-baseline — evidence

Date: 2026-08-17
Leaf: `F0A01-source-ingress-and-build-baseline`
Stage: `shell-F0`
Status: **AWAITING_INDEPENDENT_ACCEPTANCE**
This file is the candidate-bound evidence report. It does not close the leaf,
does not start F1, and does not claim M5 / stage-14 / stage-15 / F2 status.

## Harness

- Sister-tree standalone Harness only (`/home/synadmin/workspace/syn-shell/docs/harness/`).
- Syn-core Harness was **not** written.
- Authorization in this tree remains the closed two-field JSON
  (`{"schemaVersion":1,"authorized":false}`).
- Implementation carrier already on local `master`:
  `aec3fe152bfc8ad437120e92a55f4b4d87bc5eab`
  (`docs(f0): add NOTICE and standalone shell-F0 source-ingress record`).
- This report is the separate evidence carrier. Bind independent acceptance
  to the commit that introduces this file and
  `docs/harness/reports/F0A01-build-baseline-receipt.json`.
- Frozen upstream ancestor:
  `040907a1230d22941c2718aeabce7aa3c7b7d8f4`
  (`git merge-base --is-ancestor` = true).
- `origin` remains `https://github.com/SDSLeon/lightcode.git`. No fetch,
  reset, rebase, merge, push, or remote rewrite.

## Product

F0 product in this tree is documentation / lifecycle only:

- Apache `NOTICE` added; upstream `LICENSE` unmodified
  (`git diff 040907a1 HEAD -- LICENSE` is empty).
- Inventories under `docs/harness/inventories/` (module map, navigation
  slots, retain/prune, remote/relay vs Syn architecture §5.10, brand
  replacement, toolchain inspection, upstream source/license, upstream
  documentation).
- No renderer, runtime, package metadata, branding asset, dependency,
  or LICENSE change in either F0 commit.

Verified against source at the frozen SHA (independent re-read, not
re-authored):

- App views: `home`, `thread`, `draft`, `experiment`, `pullRequests`,
  `schedules`.
- Sidebar shortcut defaults: `sidebarHiddenShortcuts: ["githubActions"]`.
- Right-panel tabs: `git`, `files`, `terminal`, `browser`, `usage`,
  `notes`, `ports`, `plan`, `subagent`.
- Data layer: better-sqlite3 + drizzle tables listed in the module map.

## Evidence

Executed on WSL2 host `DESKTOP-FRK8K62` at 2026-08-17, using
`/home/synadmin/.local/share/node-v24.19.0-linux-x64/bin` so that
`engines.node >= 24.10.0` is satisfied. Default PATH Node 22.23.2 was
**not** used for these results.

| Check                                               | Result           | Note                                                                                                                                                                                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `git merge-base --is-ancestor 040907a1 HEAD`        | PASS             | Frozen SHA is ancestor of current HEAD                                                                                                                                                                 |
| `git diff --check`                                  | PASS             | empty                                                                                                                                                                                                  |
| `pnpm install --frozen-lockfile`                    | PASS after retry | First attempt failed mid-postinstall while Electron binary was still missing; `node scripts/ensure-native-deps.mjs --electron-native` then `pnpm run codex-protocol:gen` completed; lockfile unchanged |
| `pnpm run build`                                    | PASS             | `vite build` + production `tsdown`; exit 0                                                                                                                                                             |
| `pnpm run typecheck`                                | PASS             | `tsc --noEmit -p tsconfig.json`; exit 0                                                                                                                                                                |
| `electron --version`                                | `v43.1.0`        | Binary only; no BrowserWindow, no login                                                                                                                                                                |
| `pnpm start` / `pnpm run dev` / Electron app window | **NOT_EXECUTED** | `main.ts` starts SupervisorClient and usage-login cookie mirror; no proven no-provider path                                                                                                            |
| `pnpm run server` / `pnpm run relay`                | **NOT_EXECUTED** | F0 forbids remote/relay listen                                                                                                                                                                         |
| `pnpm run dist` / Windows NSIS / mobile             | **NOT_EXECUTED** | This evidence is WSL compile-only                                                                                                                                                                      |
| Real accounts, providers, pairing, connectors       | **NOT_EXECUTED** | Forbidden                                                                                                                                                                                              |

Build outputs (gitignored `dist/`, not shipped as product):

- `dist/` = 1806 files, 102437891 bytes
- `dist/main/main.cjs` 1044063 bytes
- `dist/main/supervisor.cjs` 1237620 bytes
- `dist/main/server.cjs` 473889 bytes
- `dist/main/relay.cjs` 81495 bytes
- `dist/main/preload.cjs` 163917 bytes
- `dist/renderer/index.html` 4903 bytes

SHA-256 of those artifacts is in
`docs/harness/reports/F0A01-build-baseline-receipt.json`.

Toolchain used for the executed checks:

- node `v24.19.0`
- pnpm `11.19.0`
- electron package `43.1.0`
- TypeScript `7.0.2` (repo)

`pnpm run build` warnings (not treated as failure): Tailwind
`SOURCEMAP_BROKEN`, some renderer chunks > 500 kB, tsdown CJS-format
recommendation. They are compile notes, not product defects claimed
fixed.

## Carrier

- Implementation commit: `aec3fe152bfc8ad437120e92a55f4b4d87bc5eab`
- Evidence commit: the local commit that adds this report and the
  receipt JSON. Independent acceptance must bind to that exact SHA
  after it exists (`git log -1 --format=%H -- docs/harness/reports`).
- No push. No GitHub fork remote. No Syn-core write.

## Negative claims (remain true)

- F0 is not independently accepted and is not complete
- F1 is not started
- M5 is not passed
- Syn-core `stage-14` is not closed
- Syn-core `stage-15` is not active
- F2 is not authorized
- GUI run, Windows packaged build, remote/relay, and provider sessions
  are not evidenced
