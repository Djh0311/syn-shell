# F1A01 brand and style baseline — evidence

Date: 2026-08-17
Leaf: `F1A01-brand-and-style-baseline`
Stage: `shell-F1`
Status: **AWAITING_INDEPENDENT_ACCEPTANCE**
This file does not close the leaf, does not start F2, and does not
claim M5 / stage-14 / stage-15 status.

## Harness

- Sister-tree standalone Harness only.
- Syn-core was not written.
- Authorization remains the closed two-field JSON.
- Sole current leaf is F1A01. F0A01 was moved to
  `docs/harness/awaiting/` after the user pre-check; that is not a
  closeout.
- Bind independent acceptance to the commit that introduces this
  report, the receipt JSON, and the isolated window PNG.

## Product

Visible brand and global theme only:

- `productNameFor` / `artifactPrefixFor` → Syn / Syn Nightly
- `BrandWordmark` → Syn
- Default theme preset label → Syn; light/dark CSS tokens remapped to
  paper-ink (`#f3f0ea` / `#1c1f24` / `#2a6b5e`)
- Default `themeMode` → light
- Desktop icons under `public/` and `build/` regenerated from the Syn
  paper+teal mark
- Pairing inline icon matches the same mark (visible asset only)
- Compatibility identifiers unchanged: `com.lightcode.app`, `.poracode`
  data dir, `PORACODE_*` env, `data-poracode-*` hooks, `@poracode/*`

Token extraction: `docs/harness/inventories/syn-style-tokens.md`
(from read-only Syn-core `prototypes/productized-desktop-shell/src/styles.css`).

No per-page restyle. No F2 bridge.

## Evidence

Executed on WSL2 `DESKTOP-FRK8K62` with Node v24.19.0 + pnpm 11.19.0.

| Check                                                                                           | Result                                                                                      |
| ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Targeted vitest (channel, theme presets, pairing brand, RootLayout brand)                       | PASS after one manifest assertion update                                                    |
| `pnpm run typecheck`                                                                            | PASS                                                                                        |
| `pnpm run build`                                                                                | PASS                                                                                        |
| Isolated Electron (`PORACODE_BASE_DIR` + scratch HOME, `POSTHOG_ENABLED=0`, empty `SENTRY_DSN`) | PASS — launcher CDP page target title `index.html`, renderer URL `dist/renderer/index.html` |
| CDP screenshot `window.png`                                                                     | PASS — 1460×920, visible Syn mark, paper `#f3f0ea`, ink `#1c1f24`, teal `#2a6b5e`           |
| `pnpm run server` / `relay` / dist / real accounts                                              | **NOT_EXECUTED**                                                                            |

The isolated screenshot visibly shows Syn. The CDP page target title
recorded in `docs/harness/reports/F1A01-isolated-app-evidence/launcher-receipt.json`
is `index.html`. That historical receipt is not rewritten. The earlier
wording that the CDP title was Syn is withdrawn.

Isolated launcher receipt:
`docs/harness/reports/F1A01-isolated-app-evidence/launcher-receipt.json`

Screenshot SHA-256: `304e1fb331d36a64946cc6f8c503650ea17dc42de22cae5296c3b2406ca9e782` (122762 bytes).

Supervisor still starts and may probe agent binaries under the scratch
HOME. That is not a login, not a remote listen, and not a real project
write. It is not claimed as a no-provider kernel.

Windows packaged build and mobile were not run.

## Carrier

- Implementation commit: `3e9c6600e3606d4ada04b277c8caf9eb8bab4397`
  (F1R01 catalog + scope correction). Rejected F1 implementation
  `b3dcdcb333462d5b0545207ec50cd8e84e50893c` remains an ancestor.
- Evidence commit: `2c0219850c144b147f930a40c2841a991a411dfb` introduced
  this report, the receipt JSON, and `window.png`. This commit only
  corrects the CDP-title wording and rebinds `implementationCommit`.
- No push. Origin remains `https://github.com/SDSLeon/lightcode.git`

## Negative claims (remain true)

- F1 is not independently accepted
- F2 is not started
- M5 is not passed
- Syn-core stage-14 / stage-15 are unchanged
- Compatibility identifiers are not migrated
- No packaged release
