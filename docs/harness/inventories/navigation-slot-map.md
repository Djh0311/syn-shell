# F0 inventory — navigation slot map (for later F3)

F3 is **not** authorized. This map is the observed Poracode desktop
navigation so a later F3 can do **slot replacement**: occupy or replace
unsuitable buttons/slots, keep the shell layout, and not add a second
navigation system.

Observed layout authority: left sidebar + center thread/home surface +
dockable right/bottom panels + overlay stack + command palette +
global quick composer. Syn eight-function surfaces (Attention/inbox,
secretary, project, knowledge, memory, skills, audit, settings) are
**not** present as first-class slots.

## 1. Desktop app views (`src/shared/contracts/appView.ts`)

| Slot id             | Kind | Observed content                                       |
| ------------------- | ---- | ------------------------------------------------------ |
| `view.home`         | page | `HomeView`: Home project, project list, recent threads |
| `view.thread`       | page | Split panes of threads / drafts                        |
| `view.draft`        | page | New-thread composer for a project                      |
| `view.experiment`   | page | Multi-agent experiment                                 |
| `view.pullRequests` | page | PR inbox (`SidebarShortcut`)                           |
| `view.schedules`    | page | Scheduled runs (`SidebarShortcut`)                     |

## 2. Left sidebar

Source: `views/MainView/parts/Sidebar/`.

| Slot id                          | Surface                 | Observed control                          | F3 note                                                         |
| -------------------------------- | ----------------------- | ----------------------------------------- | --------------------------------------------------------------- |
| `sidebar.home`                   | header / home row       | Home project + home terminal              | Candidate Syn home / Attention entry                            |
| `sidebar.projects`               | body                    | Project sections, worktrees, threads      | Candidate Syn project list                                      |
| `sidebar.thread.plus`            | project row             | New thread                                | Keep interaction; Syn must not make thread id the identity root |
| `sidebar.terminal`               | project / home row      | Open project terminal                     | Keep as shell capability                                        |
| `sidebar.search`                 | header                  | Thread search overlay                     | Keep                                                            |
| `sidebar.browser`                | header                  | Toggle browser panel                      | Keep or later prune with computer-use                           |
| `sidebar.remoteAccess`           | header / footer         | Remote Access settings + status icon      | Security-sensitive; not a Syn identity slot                     |
| `sidebar.workspaceSwitcher`      | footer                  | Workspace switch                          | Keep                                                            |
| `sidebar.shortcut.pullRequests`  | footer / collapsed rail | Configurable; default visible             | GitHub plugin first-period candidate                            |
| `sidebar.shortcut.githubActions` | footer / collapsed rail | Configurable; **default hidden**          | Same                                                            |
| `sidebar.shortcut.schedules`     | footer / collapsed rail | Configurable; default visible             | Not Syn daily-scheduler                                         |
| `sidebar.settings`               | footer                  | Opens Settings overlay                    | Candidate Syn settings entry                                    |
| `sidebar.hide`                   | footer                  | Collapse sidebar                          | Keep                                                            |
| `sidebar.update`                 | footer                  | Auto-update entry (conditional)           | Poracode updater; replace or drop in F1/F5                      |
| `sidebar.whatsNew`               | footer                  | Changelog                                 | Poracode changelog; inventory only                              |
| `sidebar.remoteServers`          | body                    | Connected remote servers + remote threads | Deferred with remote/relay policy                               |

Configurable order/visibility: `sidebarShortcutOrder`,
`sidebarHiddenShortcuts` in `src/shared/settings.ts`.

## 3. Right / bottom panels

`RightPanelTab` in `src/renderer/state/panelStore.ts`:

| Slot id          | Dockable              | Observed              |
| ---------------- | --------------------- | --------------------- |
| `panel.git`      | yes                   | Git review            |
| `panel.files`    | yes                   | Project tree / editor |
| `panel.terminal` | yes                   | Dev terminal          |
| `panel.browser`  | yes                   | In-app browser        |
| `panel.usage`    | yes                   | Provider usage        |
| `panel.notes`    | yes                   | Notes + todos         |
| `panel.ports`    | no (fixed)            | Port forwards         |
| `panel.plan`     | no (thread-transient) | Agent plan            |
| `panel.subagent` | no (thread-transient) | Sub-agent dock        |

Dock zones: `right-panel` (top/bottom split) and `bottom-panel`
(left/right, terminal sits between). F3 should reuse these docks rather
than invent a second inspector.

## 4. Overlay / modal slots

Mounted from `AppOverlays` and related views:

| Slot id                                          | Overlay                      |
| ------------------------------------------------ | ---------------------------- |
| `overlay.welcome`                                | First-run Welcome            |
| `overlay.whatsNew`                               | What's New                   |
| `overlay.settings`                               | App settings                 |
| `overlay.projectSettings`                        | Per-project settings         |
| `overlay.gitReview`                              | Git review (also a panel)    |
| `overlay.prReview`                               | Pull request review          |
| `overlay.githubActions`                          | GitHub Actions               |
| `overlay.fileEditor`                             | File editor                  |
| `overlay.browser`                                | Maximized browser            |
| `overlay.createProject` / `overlay.cloneProject` | Add/clone project            |
| `overlay.loginTerminal`                          | Provider CLI login           |
| `overlay.threadSearch`                           | Thread search                |
| `overlay.quickComposer`                          | Global quick composer window |
| `overlay.commandPalette`                         | Command palette              |

Quick composer is a **separate BrowserWindow**
(`createQuickComposerWindow`) plus `quick-composer.toggle`. F3 should
keep the interaction pattern.

## 5. Command palette (quick-entry slots)

Stable ids from `src/renderer/commands/registry.ts` `baseCommands()`:

`palette.open`, `settings.open`, `changelog.open`, `find.open`,
`sidebar.toggle`, `project.add`, `project.settings.open`, `thread.new`,
`thread.new.panel`, `thread.search.open`, `thread.archive`,
`thread.star`, `thread.rename`, `thread.next`, `thread.previous`,
`thread.recent.next`, `thread.recent.previous`, `terminal.toggle`,
`terminal.command.run`, `files.open`, `files.toggle`, `git.open`,
`pane.close`, `editor.save`, `editor.close`, `editor.open`, `tab.next`,
`tab.previous`, `browser.focus-address-bar`, `browser.toggle`,
`browser.tab.new`.

Plus dynamic `script.<id>.run` and `chat.command.<id>`.

Group label `"Poracode"` on several commands is a brand-replacement item.

## 6. Settings sections (desktop)

Groups in `SettingsSidebar.tsx`:

| Group     | Section ids                                                                             |
| --------- | --------------------------------------------------------------------------------------- |
| Personal  | `profile`, `workspaces`, `general`, `appearance`, `audio`, `notifications`, `shortcuts` |
| Workspace | `terminal`, `threads`, `git`, `worktrees`, `search`, `browser`, `archived`              |
| Agents    | expandable per-agent tree + `ai`, `skills`, `mcpServers`, `plugins`, `usage`            |
| Remote    | `remoteAccess`, `remoteServers`                                                         |
| About     | `changelog`, `about`, `dev` (dev builds only)                                           |

Desktop-only (hidden in remote/PWA): `search`, `threads`, `shortcuts`,
`remoteAccess`, `remoteServers`, `agents`, `skills`, `mcpServers`,
`plugins`, `browser`, `archived`, `about`.

Project settings overlay is a second sidebar: General, Worktrees,
Scripts/Actions, MCP, Skills, Search.

## 7. Mobile / PWA routes (deferred)

`src/mobile/router.tsx`: `/threads`, `/thread/$threadId`,
`/subagent/$threadId/$parentItemId`, `/notes/$threadId`, `/new`,
`/desktops`, `/settings`, `/settings/desktop`, `/settings/$section`,
`/usage`, `/browser`, `/ports`, `/projects`, `/workspace/$threadId`,
`/terminal/$projectId`, `/pr/$prNumber` (+ changes/commits/checks).

Not a first-period Syn navigation target.

## 8. F3 replacement sketch (not an implementation)

Later F3, if authorized, should map Syn surfaces onto existing slots
instead of adding a ribbon:

| Syn surface (adoption plan)    | Likely slot to occupy/replace                                                           |
| ------------------------------ | --------------------------------------------------------------------------------------- |
| Home Attention / inbox         | `view.home` + `sidebar.home`                                                            |
| Secretary conversation / brief | a thread pane or `overlay.quickComposer`, **not** a new root nav                        |
| Project                        | `sidebar.projects` + `panel.files` / `panel.git`                                        |
| Knowledge / memory / audit     | unused or low-value shortcuts (`schedules`, `usage`, `whatsNew`) or Settings group rows |
| Skills                         | existing `settings.skills` + Skills UI already in the shell                             |
| Settings                       | `overlay.settings` / `sidebar.settings`                                                 |

This sketch is not F3 work and does not change the UI.
