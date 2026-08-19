# Syn-shell standalone Harness — F2 construction closed

This is a **minimal standalone** Harness record for the sister working tree
`/home/synadmin/workspace/syn-shell`. It is **not** the Syn-core Harness and
does not inherit Syn `stage-14` / `stage-15` / `stage-16` / M5 / M6
lifecycle.

## Current chain

- Closed stages: `shell-F0`, `shell-F1` (independent bus PASS, 2026-08-17,
  range-limited)
- Construction-closed stage: `shell-F2` (F2A01 archived 2026-08-19;
  F2A02 contract-pin sync archived 2026-08-20;
  independent F2 acceptance not started)
- Current leaf: **none**
- Authorization: closed exact two-field form (`docs/harness/authorization.json`
  remains `{"schemaVersion":1,"authorized":false}`)
- Formal F0+F1 closeout:
  `docs/harness/reports/shell-F0-F1-closeout-acceptance.md`
- F2 construction evidence:
  `docs/harness/reports/F2A01-shell-core-bridge-client.md`

Archived lifecycle records live under `docs/harness/done/2026-08/`.
Historical F0/F1/F2 reports remain in `docs/harness/reports/`.

## Scope of this Harness

F0 + F1 construction is **closed**. shell-F2 construction is **closed**;
independent F2 acceptance is **not** started. F2A02 only retargeted the
typed contract mirror to Syn `e511726b` (contract SHA-256
`a8249fd91fd1a25da96456bfbf29031075b1fd0a3e18546a953c99147c439c55`).

Proven, range-limited, by F2A01 real process + real window:

- Main-process `SynCoreClient` speaking `f2-shell-core-bridge-v1` via a
  newly built `__syn_bridge` child
- Isolated empty core app-data root, isolated no-account window, one new
  stable-member write, shell-process destroy/rebuild, core-restored
  replay and identity

Not proven and not started:

- Independent F2 acceptance
- F3/F4/F5 slot replacement or execution governance
- Changing on-disk / on-wire compatibility identifiers (`com.lightcode.app`,
  `.poracode` data dir, `PORACODE_*` env, `data-poracode-*` hooks,
  `@poracode/*` package names)
- LICENSE edits, push, fake fork remote, mobile, relay/server listen,
  real accounts, providers, connectors, or network-business writes
- Per-page UI redesign
- Windows packaged build or a published release
- Writing Syn-core (`/home/synadmin/workspace/syn`)
- Core mid-write crash recovery, SIGKILL of the core process

## Next

No current leaf. Do not start F3 or any later stage. Independent F2
acceptance waits for a later director kickoff. Authorization remains
the closed two-field JSON.
