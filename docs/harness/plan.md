# Syn-shell standalone Harness - F3 active

This is a **minimal standalone** Harness record for the sister working tree
`/home/synadmin/workspace/syn-shell`. It is **not** the Syn-core Harness and
does not inherit Syn `stage-14` / `stage-15` / `stage-16` / M5 / M6
lifecycle.

## Current chain

- Closed stages: `shell-F0`, `shell-F1` (independent bus PASS, 2026-08-17,
  range-limited); `shell-F2` (closed 2026-08-20 by director decision:
  F2A01 `f73bb516` + F2A02 pin sync `16f01df3`; full-F2 acceptance FAIL
  → Syn-core repair `e511726b` → scoped re-verdict PASS 2026-08-20 02:18;
  stage file archived under done/2026-08/)
- Active stage: `shell-F3`; current leaf: `none (S05 archived for final independent checkpoint)`
- Authorization: closed exact two-field form (`docs/harness/authorization.json`
  remains `{"schemaVersion":1,"authorized":false}`)
- Formal F0+F1 closeout:
  `docs/harness/reports/shell-F0-F1-closeout-acceptance.md`
- F2 construction evidence:
  `docs/harness/reports/F2A01-shell-core-bridge-client.md`

Archived lifecycle records live under `docs/harness/done/2026-08/`.
Historical F0/F1/F2 reports remain in `docs/harness/reports/`.

## Scope of this Harness

F0 + F1 + F2 are **closed**. F3 is active through the S05 independent PASS
stop and is scoped by the
kickoff and current leaf above. F2 closure is scoped by the full-F2
acceptance plus the 2026-08-20 scoped re-verdict (PASS, bound to syn
`e511726b` / syn-shell `16f01df3`; contract SHA-256
`a8249fd91fd1a25da96456bfbf29031075b1fd0a3e18546a953c99147c439c55`).
Corrections to the F2A01 report's carrier section are recorded in
`docs/harness/reports/F2A01-carrier-corrections.md`.

Proven, range-limited, by F2A01 real process + real window:

- Main-process `SynCoreClient` speaking `f2-shell-core-bridge-v1` via a
  newly built `__syn_bridge` child
- Isolated empty core app-data root, isolated no-account window, one new
  stable-member write, shell-process destroy/rebuild, core-restored
  replay and identity

Not proven and not started:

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

S01 independent acceptance passed at candidate `e1a89916` after a bounded
localization repair; the S01 leaf is archived under `done/2026-08/`. S02
closed with candidate `bfa74b6e` and two-generation evidence in
`F3S02-isolated-app-evidence`; its CLI basename preflight correction was part
of that slice and is not a separate leaf. S03 closed with candidate
`ab15d94c` and two-generation evidence in `F3S03-isolated-app-evidence`.
S04 is closed with shell product `6b4b357a` and evidence `d99ccd36`. S05 is
archived for the final checkpoint with shell product `2c92b465`, evidence `840cbc30`, and frozen core
addendum `efb99eb` (`0fcad72d192e296d061e45e3bec08d00eb67394de119120ef7d26e5372ae738b`).
It is read-only and has no send/model/provider path. The final independent
checkpoint is the only remaining S05 gate; after PASS its package stays open
for the supervising director. Authorization remains the closed two-field JSON.
F4/F5, real providers, credentials, push, and compatibility changes remain
outside this stage.
