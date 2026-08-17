# F0 inventory — Poracode brand replacement

F1 will replace Poracode brand. F0 only lists surfaces. No asset,
string, package name, or icon was changed.

Apache-2.0 does **not** license the marks. Syn must not ship the
Poracode / Pora / Lightcode names as its product brand.

## Identity constants

`src/shared/channel.ts`:

| Function             | stable              | nightly                     |
| -------------------- | ------------------- | --------------------------- |
| `productNameFor`     | `Poracode`          | `Poracode Nightly`          |
| `appIdFor`           | `com.lightcode.app` | `com.lightcode.app.nightly` |
| `userDataDirNameFor` | `.poracode`         | `.poracode-nightly`         |
| `artifactPrefixFor`  | `Poracode`          | `Poracode-Nightly`          |

`appIdFor` comments say the Lightcode id is kept so OS upgrades retain
credentials. Changing it is a migration, not a string swap.

## Package / native ids (do not edit in F0)

| Location                  | Observed                                                                                                 |
| ------------------------- | -------------------------------------------------------------------------------------------------------- |
| root `package.json`       | `"name": "poracode"`, homepage `https://poracode.com/`, author `SDSLeon`, repository `SDSLeon/lightcode` |
| `packages/agents-usage`   | `@poracode/agents-usage`                                                                                 |
| `packages/codex-protocol` | `@poracode/codex-protocol`                                                                               |
| `native/activity-bridge`  | `@poracode/activity-bridge`, `PoracodeActivityBridge.podspec`                                            |
| `native/ssh-bridge`       | `@poracode/ssh-bridge`, Java `com.poracode.sshbridge`                                                    |
| `website/package.json`    | `poracode-website`                                                                                       |
| `capacitor.config.json`   | `appId: com.lightcodeapp.mobile`, `appName: Poracode`                                                    |
| Android                   | `com.poracode.app`                                                                                       |
| iOS                       | `PoracodeActivities` targets under `ios/App` and `native/ios`                                            |

## Path-named sources (40 git paths contain poracode/lightcode)

Examples: `src/main/poracodeData.ts`, `src/shared/poracodePaths.ts`,
`src/supervisor/agents/plugin/forward-runtime/poracode-hook-runtime.mjs`,
`src/supervisor/agents/opencode/plugin/poracode-status.mjs`,
`.agents/skills/interactive-testing/scripts/poracode-*.mjs`.

Renames are F1+ and need a data-dir migration plan.

## Visual assets

- `branding/` — `BRAND.md`, SVG masters, mocks, social
- `build/icon.png`, `icon.icns`, `icon.ico`, nightly and tray variants
- `public/app-icon.svg`, PWA icons
- `poracode-initial.png`
- `chrome-extension/icons/`
- Android / iOS / website raster icons

## User-visible copy (renderer — F1 must localize replacements)

- Welcome / About / changelog / tray
- Command palette group `"Poracode"`
- Pairing HTML (`src/main/remote/pairingPage.ts`) mentions Poracode
- i18n catalogs under `src/renderer/locales/*` contain the product name
- Website marketing copy

F0 does not run `i18n:extract` and does not edit catalogs.

## Protocol / storage leftover strings

| Kind                                 | Example                                                              |
| ------------------------------------ | -------------------------------------------------------------------- |
| DOM / CSS hooks                      | `data-poracode-composer`, `.poracode-sidebar-aside`                  |
| IPC / headers                        | `x-poracode-command-id`                                              |
| Custom protocol                      | `poracode-local://`                                                  |
| Env vars                             | `PORACODE_*`, `VITE_PORACODE_SKIP_WELCOME`                           |
| Secret prefix                        | `lc-safe:`, pairing `lc_pair_`                                       |
| Relay cookie                         | `lc_forward` / relay routing cookie                                  |
| IndexedDB                            | mobile storage comments: “Stable pre-rebrand IndexedDB identity”     |
| Production pairing / hosted app URLs | channel-keyed `poracode` hosts in `DesktopRemoteAccessController.ts` |

Several of these are **compatibility keys**. Replacing them can orphan
pairings and settings. F1 brand work must split “visible mark” from
“on-disk / on-wire identifier”.

## What F0 already did for attribution

- Added `NOTICE` naming the upstream Work and stating the marks are
  not licensed
- Left `LICENSE` and all Poracode identifiers untouched
