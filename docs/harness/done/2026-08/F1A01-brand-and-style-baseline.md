# F1A01 brand and style baseline

Stage: `shell-F1` brand and style baseline

Goal: extract Syn visual tokens from the read-only Tauri frontend, replace
visible Poracode brand assets, apply the tokens on the shell global theme
layer without redrawing pages, and prove an isolated Electron window
starts with a screenshot.

Status: independently accepted and archived 2026-08-17 (F1R01 bus PASS,
range-limited). This file is no longer a current leaf. Do not start F2.

Source receipt: user 2026-08-17 confirmed F0 pre-check and explicitly
started F1, adding Electron window-start + screenshot to the F1 exit
condition.

Product:

- `src/renderer/theme/*` default Syn preset
- `src/renderer/styles.css` light/dark token remap + paper texture + fonts
- `src/shared/channel.ts` visible product name
- `BrandWordmark`, icons under `public/` and `build/`
- Isolated Electron smoke script

Evidence:

- `docs/harness/inventories/syn-style-tokens.md`
- `docs/harness/reports/F1A01-brand-and-style-baseline.md`
- `docs/harness/reports/F1A01-build-and-window-receipt.json`
- `docs/harness/reports/F1A01-isolated-app-evidence/`

Carrier: implementation commit + separate candidate-bound evidence
commit on local `master`. No push.

Allowed to touch: paths listed on `docs/harness/done/2026-08/shell-F1.md`.

## Closeout (2026-08-17)

Independent bus PASS, range-limited. Binding:

- Exact implementation: `3e9c6600e3606d4ada04b277c8caf9eb8bab4397`
- Evidence/report binding: `ef86df416271b84325b0ef2ee6a3aca28f04425b`

Proves only global Syn brand/style on the theme layer and the bound
isolated Electron screenshot. Does not prove F2, Syn-core bridge,
M5/M6, real accounts/providers, Windows packaged build, or a release.

Formal record: `docs/harness/reports/shell-F0-F1-closeout-acceptance.md`

## Negative claims (must remain true)

- F2 is not started and is not authorized
- M5 is not passed
- Syn-core `stage-14` is not closed
- Syn-core `stage-15` is not active
- Compatibility identifiers are not claimed migrated
- No real account, provider, remote pairing, or packaged release
