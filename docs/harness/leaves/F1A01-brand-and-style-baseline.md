# F1A01 brand and style baseline

Stage: `shell-F1` brand and style baseline

Goal: extract Syn visual tokens from the read-only Tauri frontend, replace
visible Poracode brand assets, apply the tokens on the shell global theme
layer without redrawing pages, and prove an isolated Electron window
starts with a screenshot. Keep the report
`AWAITING_INDEPENDENT_ACCEPTANCE`. Do not start F2.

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

Allowed to touch: paths listed on `docs/harness/stages/shell-F1.md`.

## Negative claims (must remain true)

- F1 is not independently accepted and is not complete
- F2 is not started
- M5 is not passed
- Syn-core `stage-14` is not closed
- Syn-core `stage-15` is not active
- Compatibility identifiers are not claimed migrated
- No real account, provider, remote pairing, or packaged release
