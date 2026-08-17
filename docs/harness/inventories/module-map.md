# F0 inventory — module map

Counts are `git ls-files` at SHA
`040907a1230d22941c2718aeabce7aa3c7b7d8f4`. They are source-ingress
facts, not a maintainability claim.

| Tree             | Tracked files | Role (observed upstream, not adopted Syn behavior)                                                                          |
| ---------------- | ------------: | --------------------------------------------------------------------------------------------------------------------------- |
| `src/main`       |           266 | Electron main process: window, IPC, SQLite, remote access host, browser panels, SSH, schedules, computer-use, tray, updates |
| `src/renderer`   |          1158 | Desktop React UI (HeroUI), Zustand stores, command palette, overlays, provider chrome                                       |
| `src/server`     |            14 | Headless remote host CLI + self-hostable relay                                                                              |
| `src/supervisor` |           692 | Forked Node agent runtime: PTY/structured agents, git, GitHub, MCP, LSP, WSL, plugins                                       |
| `src/mobile`     |           191 | Capacitor / PWA remote client                                                                                               |
| `src/shared`     |           217 | Shared contracts, IPC map, settings, remote protocol, paths                                                                 |
| `packages`       |            53 | `@poracode/agents-usage`, `@poracode/codex-protocol`                                                                        |
| `native`         |            24 | `@poracode/activity-bridge`, `@poracode/ssh-bridge` plus iOS Live Activities sources                                        |
| Whole tree       |          3051 | Also `android/`, `ios/`, `website/`, `branding/`, `chrome-extension/`, `scripts/`, `docs/`, `resources/`                    |

## `src/main`

Composition root: `src/main/main.ts` (Electron). Notable clusters:

- `window/` — main window, quick composer, navigation guards
- `ipc/` — local handlers + procedure registration
- `db.ts` + `db/` — better-sqlite3 connection, drizzle schema, migrations
- `remote/` — `RemoteAccessServer`, pairing, auth store, HTTP/WS, port-forward, Tailscale, push
- `supervisor/SupervisorClient.ts` — forks supervisor; renderer must not spawn agents
- `browser/`, `computer-use/`, `ssh/`, `schedules/`, `usageLogin/`, `updates/`
- `poracodeData.ts` — user-data root (`.poracode` / `.poracode-nightly`)

Electron-free (per upstream `docs/REMOTE_ARCHITECTURE.md`): `db.ts`,
`remote/*`, `SupervisorClient.ts`, `poracodeData.ts`, `sharedSettingsFile.ts`.
That document is inventory, not Syn architecture.

## `src/renderer`

- `views/MainView` — AppShell, Sidebar, right panel, overlays
- `views/SettingsOverlay`, `ProjectSettingsOverlay`, `QuickComposerOverlay`
- `components/thread`, `providers`, `layout`, `composer`
- `state/` — Zustand app/panel/settings/git/remote stores
- `commands/registry.ts` — command palette
- `locales/` — Lingui catalogs (`en` + 12 non-English)

## `src/server`

- `cli.ts` / `createHeadlessRemoteHost.ts` — `pnpm run server`
- `pairingControl.ts` — file-lock pairing URL request for a running host
- `relay/` — `pnpm run relay` (`relayHost.ts`, `relayServer.ts`)

## `src/supervisor`

Owns all agent processes. Adapter directories under `agents/`:

`acp`, `acp-generic`, `acpRegistry`, `antigravity`, `claude`, `codex`,
`commandcode`, `copilot`, `cursor`, `factory`, `gemini`, `grok`, `kimi`,
`muse`, `opencode`, `pi`, `qoder`, `qwen`, plus MCP helpers
(`appControlsMcp`, `browserMcp`, `chromeMcp`, `computerUseMcp`,
`crossagentMcp`, `userMcp`).

Also: `runtime/` (thread session, credentials, usage), `git/`, `github.ts`,
`mcp/`, `lsp/`, `skills/`, `wsl/`, `plugins/`.

## `src/mobile`

PWA / Capacitor client: pairing, Dexie storage, remote snapshot/socket,
threads/git/files/settings routes. Deferred for Syn first period (see
retain/prune).

## `src/shared`

- `contracts/` — project, thread, agent, git, schedule, skill, workspace
- `ipc/` — procedure map used by main ↔ supervisor ↔ renderer
- `remote/` — protocol v2, pairing URL, relay protocol v1, client
- `channel.ts` / `appName.ts` / `poracodePaths.ts` — product identity
- `settings.ts` — shared settings schema (`remoteAccessEnabled` default `false`)

## `packages` and `native`

| Package                     | Path                      | Observed purpose                |
| --------------------------- | ------------------------- | ------------------------------- |
| `@poracode/agents-usage`    | `packages/agents-usage`   | Provider usage/quota collectors |
| `@poracode/codex-protocol`  | `packages/codex-protocol` | Generated Codex protocol types  |
| `@poracode/activity-bridge` | `native/activity-bridge`  | iOS Live Activities             |
| `@poracode/ssh-bridge`      | `native/ssh-bridge`       | iOS/Android SSH plugin          |

## Data layer

Stack: **better-sqlite3** + **drizzle-orm** (`src/main/db.schema.ts`,
`src/main/db/connection.ts`). User DB path:
`$HOME/.poracode/state.sqlite` (stable) or `.poracode-nightly`.

Drizzle tables: `projects`, `threads`, `app_state`,
`remote_command_receipts`, `pr_watches`, `project_notes`,
`thread_runtime_items`, `thread_context_usage`, `thread_completed_turns`.

Additional raw tables created in `connection.ts`: `usage_events`,
`usage_token_ledger`, `usage_token_samples`, `scheduled_tasks`,
`scheduled_task_runs`.

Settings live in `settings.json` beside the DB, not in SQLite.

This data layer is Poracode thread/project state. It is **not** the Syn
RoleSession / fact / ExecutionGrant store. F2 must keep those identities
in Syn-core.

## Adjacent trees (not in the eight-module map, still present)

- `android/`, `ios/` — Capacitor native shells
- `website/` — Poracode marketing site
- `branding/` — Poracode brand masters
- `chrome-extension/`
- `resources/plugins/` — browser-tools, chrome-tools, computer-use, github, outlook, subagent-delegation
- `scripts/` — desktop dist, mobile, WSL helpers, native ABI, probes
