# F0 inventory — local toolchain inspection

Inspection date: 2026-08-17. Host: WSL2
`Linux DESKTOP-FRK8K62 6.18.33.2-microsoft-standard-WSL2`.

These are **inspection facts** captured before the evidence commit.
Executed check results belong in the candidate-bound evidence report
`docs/harness/reports/F0A01-source-ingress-and-build-baseline.md`
and `docs/harness/reports/F0A01-build-baseline-receipt.json`.
That later execution used Node v24.19.0 off PATH and recorded
`pnpm run build` PASS and `pnpm run typecheck` PASS. It does not
rewrite the table below, which remains the PATH inspection snapshot.

## Observed on PATH

| Tool                | Path                                 | Version  | Required by this tree                   | Verdict                          |
| ------------------- | ------------------------------------ | -------- | --------------------------------------- | -------------------------------- |
| `node`              | `/home/synadmin/.local/bin/node`     | v22.23.2 | `engines.node` `>=24.10.0`              | **INCOMPATIBLE** as default PATH |
| `npm`               | `/home/synadmin/.local/bin/npm`      | 10.9.8   | not pinned                              | unused by F0                     |
| `pnpm`              | `/home/synadmin/.local/bin/pnpm`     | 11.19.0  | `packageManager` `pnpm@11.19.0+sha512…` | matches lock pin                 |
| `corepack`          | `/home/synadmin/.local/bin/corepack` | 0.34.6   | —                                       | present                          |
| `electron` (global) | —                                    | —        | —                                       | unavailable                      |
| `tsc` (repo)        | `node_modules/.bin/tsc`              | 7.0.2    | AGENTS.md TypeScript 7                  | present                          |

## Node 24 available off PATH

`/home/synadmin/.local/share/node-v24.19.0-linux-x64/bin/node` exists
(v24.19.0) and **does** satisfy `>=24.10.0`. F0 typecheck/build, if
executed, must use this binary (or another ≥24.10.0) and must say so.
A result produced by PATH Node 22 is not an F0 baseline.

Also found: `/home/synadmin/.local/share/node-v22.23.2-linux-x64/bin/node`
(the PATH version) and a Cursor-bundled Node. Neither is the engines
baseline.

## Install / Electron presence

| Item                   | Fact                                                                         |
| ---------------------- | ---------------------------------------------------------------------------- |
| `node_modules/`        | present (pnpm layout)                                                        |
| Local Electron package | `electron@43.1.0`                                                            |
| `pnpm install`         | **not executed** (tree already has modules; F0 does not change dependencies) |
| Display                | `DISPLAY=:0`, `WAYLAND_DISPLAY=wayland-0`                                    |

Inspection side-effect: resolving `node_modules/.bin/electron --version`
caused Electron to download its binary and printed `v43.1.0`. That was
**not** an app session: no BrowserWindow, no login, no provider, no
remote/relay, no project, no agent. It is not product evidence.

## Allowed vs refused operations

Allowed in principle (no-account): `pnpm run typecheck`, `pnpm run build`,
`git diff --check`, SHA ancestry check, using Node 24 off PATH.

Refused as a default F0 check:

- `pnpm run dist` / release / mobile / `cap:*`
- `pnpm run server` / `pnpm run relay`
- `pnpm run dev` / `pnpm start` / any Electron app window
- provider integration tests, interactive smoke that launches the app
- i18n extract, website build

Reason `electron-startup-smoke` is **NOT_EXECUTED** unless a later
amendment proves a no-provider path: `src/main/main.ts` constructs
`SupervisorClient`, `startUsageLoginCookieMirror`, browser/Chrome
bridges, computer-use ingress, and a remote-access controller. Default
settings leave remote **off**, but supervisor start still probes agent
runtimes. F0 cannot claim a no-provider Electron session from that
entry.

## Windows build note

The adoption plan mentioned “Windows build + WSL development”. This F0
inspection is **WSL only**. No Windows native Electron build was run.
That absence is recorded, not papered over.
