# Syn-shell standalone Harness — F0 + F1 closed

This is a **minimal standalone** Harness record for the sister working tree
`/home/synadmin/workspace/syn-shell`. It is **not** the Syn-core Harness and
does not inherit Syn `stage-14` / `stage-15` / M5 / M6 lifecycle.

## Current chain

- Closed stages: `shell-F0`, `shell-F1` (independent bus PASS, 2026-08-17,
  range-limited)
- Current leaf: **none**
- Authorization: closed exact two-field form (`docs/harness/authorization.json`
  remains `{"schemaVersion":1,"authorized":false}`)
- Formal closeout:
  `docs/harness/reports/shell-F0-F1-closeout-acceptance.md`

Archived lifecycle records live under `docs/harness/done/2026-08/`.
Historical F0/F1 reports, receipts, and the isolated window PNG remain
in `docs/harness/reports/` as submitted evidence.

## Scope of this Harness

F0 + F1 construction is **closed**. No later stage is open.

Proven, range-limited:

- F0 source ingress and Apache NOTICE attribution (LICENSE unmodified)
- F1 visible Syn brand and global paper-ink theme
- Isolated no-account Electron window start + bound screenshot

Not proven and not started:

- F2 contract freeze or Syn-core bridge
- F3/F4/F5 slot replacement or execution governance
- Changing on-disk / on-wire compatibility identifiers (`com.lightcode.app`,
  `.poracode` data dir, `PORACODE_*` env, `data-poracode-*` hooks,
  `@poracode/*` package names)
- LICENSE edits, push, fake fork remote, mobile, relay/server listen,
  real accounts, providers, connectors, or network-business writes
- Per-page UI redesign
- Windows packaged build or a published release
- M5 / M6 / Syn-core stage-14 / stage-15

## Next

No current leaf. Do not start F2 or any later stage. Authorization
remains the closed two-field JSON until a later user instruction
opens a new leaf.
