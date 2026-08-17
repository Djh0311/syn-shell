# Syn-shell standalone Harness — shell-F1

This is a **minimal standalone** Harness record for the sister working tree
`/home/synadmin/workspace/syn-shell`. It is **not** the Syn-core Harness and
does not inherit Syn `stage-14` / `stage-15` / M5 / M6 lifecycle.

## Current chain

- Open stages: `shell-F0` (awaiting independent acceptance) and `shell-F1`
- Sole current leaf: `F1A01-brand-and-style-baseline`
- Authorization: closed exact two-field form (`docs/harness/authorization.json`)
- F0A01 remains `AWAITING_INDEPENDENT_ACCEPTANCE` (user 2026-08-17 pre-check
  passed; that is not a closeout)

## Scope of this Harness

Current construction is **F1 only**: brand and style baseline, plus the
isolated Electron window-start proof that F0 recorded as NOT_EXECUTED.

In scope:

- Extract Syn visual tokens from the read-only Tauri frontend
- Replace visible Poracode marks (wordmark, window title, default theme
  label, app/tray icons used by the desktop shell)
- Apply tokens on the **global theme layer** (CSS variables, default
  preset, fonts, paper texture). Do not redraw pages
- Isolated no-account Electron window start + screenshot
- F1 report stays `AWAITING_INDEPENDENT_ACCEPTANCE`

Out of scope:

- F2 contract freeze or Syn-core bridge
- F3/F4/F5 slot replacement or execution governance
- Changing on-disk / on-wire compatibility identifiers (`com.lightcode.app`,
  `.poracode` data dir, `PORACODE_*` env, `data-poracode-*` hooks,
  `@poracode/*` package names)
- LICENSE edits, push, fake fork remote, mobile, relay/server listen,
  real accounts, providers, connectors, or network-business writes
- Per-page UI redesign

## Next

Independent acceptance of F1A01. This plan does not start F2.
