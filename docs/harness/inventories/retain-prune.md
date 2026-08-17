# F0 inventory — retain / prune

Nothing is deleted in F0. This is a **record**, not a deletion list.
“Prune” means later stages may drop, quarantine, or stop shipping the
tree. Silent deletion is forbidden by the adoption plan.

Classification uses the 2026-08-17 shell-adoption plan and direction
decision. Those documents live in Syn-core and are cited as intent, not
copied as this tree’s product canon.

## Retain as Syn-shell skeleton (first-period candidates)

| Area                                                       | Why retain                                                               |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| Electron / TypeScript stack                                | Direction: no Tauri remigration                                          |
| `src/main` window/IPC/DB/supervisor client                 | Desktop host                                                             |
| `src/renderer` layout, sidebar, panels, composer, overlays | Layout authority for F3 slot replacement                                 |
| `src/supervisor` runtime + provider adapters               | Multi-agent orchestration the shell is meant to keep                     |
| `src/shared` contracts/IPC/settings                        | Shared types; F2 will add a Syn-core boundary beside them                |
| `src/server/createHeadlessRemoteHost.ts`                   | Headless composition is useful later; **do not run in F0**               |
| `packages/codex-protocol`                                  | Protocol types for Codex adapter                                         |
| `native/ssh-bridge` + WSL helpers                          | Windows/WSL path the user already used                                   |
| Git / worktree / PR review UI                              | Coding-agent shell capability                                            |
| GitHub plugin (`resources/plugins/github`)                 | First-period, **read-face first**; writes stay under Syn connector gates |
| better-sqlite3 / drizzle                                   | Shell persistence only; not Syn fact store                               |
| Apache `LICENSE` + F0 `NOTICE`                             | Attribution obligation                                                   |

## Defer (keep in tree, out of first-period product)

| Area                                        | Reason                                  |
| ------------------------------------------- | --------------------------------------- |
| `src/mobile`, `android/`, `ios/`, Capacitor | Mobile is postponed, not banned         |
| `src/server/relay`                          | Needs §5.10 model before any Syn use    |
| Remote Access / pairing / push              | Same; default remains off               |
| `packages/agents-usage` live collectors     | Talks to real provider quota endpoints  |
| Auto-updater + `scripts/update-server.mjs`  | Points at Poracode update identity      |
| Hosted pairing / `poracode.com` URLs        | Foreign brand + network                 |
| i18n catalogs                               | Keep mechanism; F1 must restyle strings |

## Prune / do not ship in Syn first period (still do not delete now)

| Area                                                                | Reason                                                       |
| ------------------------------------------------------------------- | ------------------------------------------------------------ |
| `chrome-extension/`                                                 | Explicitly out of first period                               |
| `src/main/computer-use/` + `resources/plugins/computer-use`         | Explicitly out of first period                               |
| `resources/plugins/outlook`                                         | Explicitly out of first period                               |
| `website/` marketing                                                | Poracode brand site                                          |
| `branding/` Poracode masters                                        | Replaced in F1, not deleted in F0                            |
| `poracode-initial.png` and Poracode icons under `build/`, `public/` | Brand assets                                                 |
| Sentry / Posthog product analytics                                  | Third-party telemetry under Poracode project ids             |
| Usage-login cookie mirror against real provider sites               | Account/provider — F0 forbidden and not first-period default |
| `resources/skills/skill-creator-poracode`                           | Brand-named helper                                           |

## Do not treat as Syn behavior

| Area                                                                   | Reason                                                        |
| ---------------------------------------------------------------------- | ------------------------------------------------------------- |
| `docs/REMOTE_ARCHITECTURE.md`, `docs/MOBILE_*.md`, `docs/RELEASE_*.md` | Upstream docs; see upstream-documentation inventory           |
| `AGENTS.md` / `CLAUDE.md` / `CODEX.md`                                 | Poracode agent rules for this codebase, not Syn product canon |
| Thread / pairing / desktop ids                                         | Must not become Syn RoleSession or owner identity             |
| Poracode “Home” / Schedules                                            | Not Syn secretary / daily-scheduler                           |

## Old Tauri shell

The existing Syn Tauri prototype lives in Syn-core
(`prototypes/productized-desktop-shell`). It is **not** in this tree.
F0 does not delete or retire it.

## Size note

~2500 source files / 3051 tracked files. F0 guarantees only that the
retain list is mapped. Prune candidates stay on disk until a later
authorized leaf removes or quarantines them with its own evidence.
