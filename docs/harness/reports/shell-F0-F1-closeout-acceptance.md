# shell-F0 + shell-F1 independent acceptance — closeout

Date: 2026-08-17
Stages: `shell-F0`, `shell-F1`
Leaves: `F0A01-source-ingress-and-build-baseline`,
`F1A01-brand-and-style-baseline`
Status: **CLOSED** (independent bus PASS, range-limited)
This file is the formal closeout/acceptance record. It does not start
F2, does not write Syn-core, and does not claim M5 / M6 / stage-14 /
stage-15 / packaged-release status.

Authorization remains the closed two-field JSON
(`{"schemaVersion":1,"authorized":false}`).

## Harness

- Sister-tree standalone Harness only
  (`/home/synadmin/workspace/syn-shell/docs/harness/`).
- File location is the lifecycle fact. Active leaves/stages were
  atomically moved to `docs/harness/done/2026-08/`. There is **no
  current leaf** and no open stage under `docs/harness/leaves/` or
  `docs/harness/stages/`.
- Historical evidence stays in place:
  - `docs/harness/reports/F0A01-source-ingress-and-build-baseline.md`
  - `docs/harness/reports/F0A01-build-baseline-receipt.json`
  - `docs/harness/reports/F1A01-brand-and-style-baseline.md`
  - `docs/harness/reports/F1A01-build-and-window-receipt.json`
  - `docs/harness/reports/F1A01-isolated-app-evidence/launcher-receipt.json`
  - `docs/harness/reports/F1A01-isolated-app-evidence/window.png`
- Those submitted reports keep their original
  `AWAITING_INDEPENDENT_ACCEPTANCE` wording. Acceptance is this
  record plus the archived file locations, not a rewrite of the
  historical receipts.

## Product

Range-limited proof only:

- F0: source ingress of upstream
  `040907a1230d22941c2718aeabce7aa3c7b7d8f4`, Apache NOTICE
  attribution, LICENSE unmodified, inventories, no-account
  typecheck/build baseline.
- F1 / F1R01: visible Syn product name and wordmark, global
  paper-ink theme tokens, desktop/PWA icon assets, necessary Lingui
  catalog updates for the three replaced settings strings, isolated
  Electron window with bound screenshot.

No F2 contract, no Syn-core bridge, no per-page restyle, no
compatibility-id migration.

## Evidence

Independent bus conclusion 2026-08-17: F0 (user-released, re-checked)

- F1R01 jointly **PASS**, range-limited.

Bound SHAs (full):

| Role                       | SHA                                        |
| -------------------------- | ------------------------------------------ |
| F0 implementation          | `aec3fe152bfc8ad437120e92a55f4b4d87bc5eab` |
| F0 evidence chain terminal | `9b474098e5a99ed1bfbd45fa6220c1dd6aadd74e` |
| F1 exact implementation    | `3e9c6600e3606d4ada04b277c8caf9eb8bab4397` |
| F1 evidence/report binding | `ef86df416271b84325b0ef2ee6a3aca28f04425b` |

Rejected F1 implementation
`b3dcdcb333462d5b0545207ec50cd8e84e50893c` remains an ancestor; F1
acceptance binds to the F1R01 implementation SHA above.

Isolated Electron CDP page target title in the historical launcher
receipt is `index.html`. Visible Syn is in `window.png`, not in that
CDP title. The historical receipt was not rewritten.

This closeout did not re-run pnpm, Electron, server, relay, provider,
or network actions.

## Carrier

- This file plus the archived F0/F1 leaf and stage records are the
  closeout lifecycle carrier.
- Single local `master` commit. No push. Origin remains
  `https://github.com/SDSLeon/lightcode.git`.

## Negative claims (remain true)

- F2 is not started and is not authorized
- Syn-core bridge is not proven
- M5 is not passed
- M6 is not started
- Syn-core `stage-14` is not closed
- Syn-core `stage-15` is not active
- Real accounts, providers, connectors, and remote pairing are not
  evidenced
- Windows packaged build is not evidenced
- No published release
- Compatibility identifiers are not migrated
