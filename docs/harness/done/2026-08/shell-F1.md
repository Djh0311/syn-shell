# Stage shell-F1 — brand and style baseline

Total plan: standalone Syn-shell Harness (`docs/harness/plan.md`)

Goal: put Syn visible brand and the extracted paper-ink style onto the
lightcode global theme layer, and prove an isolated Electron window
starts (the run proof F0 left NOT_EXECUTED). Independently accepted
and archived 2026-08-17. Do not start F2.

Current user boundary (2026-08-17 explicit continue):

- Work only in `/home/synadmin/workspace/syn-shell`
- Read Syn-core `prototypes/productized-desktop-shell/src` only
- Do not fetch, reset, rebase, merge, push, or reconfigure origin
- Do not change LICENSE, package names, app ids, user-data dir names,
  or protocol/env compatibility keys
- Do not redraw pages; theme + brand assets + global CSS only
- Isolated Electron may start only with scratch app-data / scratch HOME,
  no login, no remote/relay listen, no real projects, no real providers
- Record unavailable / incompatible / not-executed truthfully

Done standard:

- Token inventory exists and is sourced from the Syn frontend
- Visible Poracode marks on the desktop chrome are Syn
- Default light/dark CSS tokens and default theme preset match Syn
  paper-ink anchors
- Isolated Electron window starts and a screenshot is bound to the
  evidence commit
- No F2-started / M5-passed / packaged-release claim

Allowed to touch:

- `docs/harness/**`
- `NOTICE` (modification note only)
- `src/renderer/theme/**`
- `src/renderer/styles.css`
- `src/renderer/components/common/BrandWordmark.tsx`
- `src/renderer/commands/registry.ts` (group label only)
- `src/renderer/views/SettingsOverlay/parts/AppearanceSettings.tsx` (theme blurb)
- `src/renderer/views/SettingsOverlay/parts/AboutSettings.tsx` (visible copy)
- `src/renderer/locales/*/messages.po` (necessary localization catalogs for the three visible Lingui replacements)
- `.gitignore` (scratch exclusion for `.f1-isolated/`)
- `src/shared/channel.ts` (`productNameFor` / `artifactPrefixFor` only)
- `src/main/remote/pairingPage.ts` (visible pairing title/icon only)
- `src/mobile/pwaChannelIcons.test.ts`, `src/mobile/RootLayout.test.tsx`
- `src/main/remote/RemoteAccessServer.test.ts` (visible product-name assertions)
- `src/shared/channel.test.ts`, `src/shared/channel.config-parity.test.ts`
- `src/shared/settings.ts` (default `themeMode` only)
- `scripts/electron-builder.shared.cjs` (visible productName mirror)
- `index.html` (title + default appearance class)
- `public/app-icon.svg`, `public/app-icon-nightly.svg`
- `public/icons/*.png` (PNG branding assets used by the desktop/PWA chrome)
- `build/icon.png`, `build/icon-mac.png`, `build/tray-icon*.png`, `build/icon-*.png` used by the Linux desktop run
- `scripts/f1-isolated-electron-smoke.mjs`, `scripts/f1-x11-screenshot.py`
- `docs/harness/inventories/syn-style-tokens.md`
- `docs/harness/reports/F1A01-*`
- tests that assert the visible product name or default theme label

Not allowed to touch:

- `LICENSE`
- Syn-core
- Remotes / origin
- `appIdFor`, `userDataDirNameFor`, package.json name, `@poracode/*`
- Mobile native projects, website marketing rewrite, chrome-extension
- Relay/server listen, real credentials, push

## Leaves

- [x] F1A01 brand and style baseline (independently accepted 2026-08-17 after F1R01)
- [x] Independent acceptance (bus PASS, range-limited; archived with F0)

## Closeout (2026-08-17)

`SHELL_F1_INDEPENDENT_ACCEPTANCE=PASS` (range-limited). Binding:
`3e9c6600e3606d4ada04b277c8caf9eb8bab4397` /
`ef86df416271b84325b0ef2ee6a3aca28f04425b`.

This stage is archived. It does not start F2. Authorization remains
`{"schemaVersion":1,"authorized":false}`.
