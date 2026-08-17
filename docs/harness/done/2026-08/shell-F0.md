# Stage shell-F0 — source-ingress and build-baseline

Total plan: standalone Syn-shell Harness (`docs/harness/plan.md`)

Goal: freeze the local lightcode working tree as a Syn shell-adoption F0
source-ingress and record a no-account build-baseline. This stage is
documentation and lifecycle only.

Current user boundary (2026-08-17 explicit B-line authorization):

- Work only in `/home/synadmin/workspace/syn-shell`; never write Syn-core
- Clean upstream baseline is exact commit
  `040907a1230d22941c2718aeabce7aa3c7b7d8f4` from
  `https://github.com/SDSLeon/lightcode.git`
- Do not fetch, reset, rebase, merge, push, or reconfigure origin
- Do not change renderer or runtime source, package metadata, branding
  assets, upstream LICENSE, or dependencies
- Do not create a fake fork remote
- Do not run distribution, release, mobile, relay/server, remote pairing,
  provider, account, connector, or network-business actions
- Package install / typecheck / build / isolated no-account Electron
  startup may run only if they neither log in nor start providers,
  remote/relay servers, project operations, or agent sessions
- Record unavailable / incompatible / not-executed truthfully

Done standard:

- Apache-compliant NOTICE exists; upstream LICENSE unmodified
- Inventories recorded for source/license/remote, modules, navigation
  slots, remote/relay security vs Syn architecture §5.10, retain/prune,
  Poracode brand replacement, and upstream documentation
- Open stage + sole current leaf existed through independent acceptance
- Authorization remains the exact closed two-field JSON
- Implementation commit and separate candidate-bound evidence commit use
  only F0 docs / NOTICE / Harness paths
- No claim that M5 passed, stage-14 closed, stage-15 active, or F2
  authorized

Allowed to touch:

- `NOTICE` [new]
- `docs/harness/authorization.json` [new]
- `docs/harness/plan.md` [new]
- `docs/harness/stages/shell-F0.md` [new]
- `docs/harness/leaves/F0A01-source-ingress-and-build-baseline.md` [new]
- `docs/harness/inventories/*` [new]
- `docs/harness/checks.json` [new]
- `docs/harness/reports/F0A01-*` [new; evidence commit]

Not allowed to touch:

- `LICENSE`
- `src/**`, `package.json`, lockfiles, branding assets, icons, website
  product copy, mobile native projects, dependencies
- Git remotes / origin configuration
- Syn-core (`/home/synadmin/workspace/syn`)

## Leaves

- [x] F0A01 source-ingress and build-baseline (independently accepted 2026-08-17)
- [x] Independent acceptance (user pre-check + bus re-check; archived with F1)

## Closeout (2026-08-17)

`SHELL_F0_INDEPENDENT_ACCEPTANCE=PASS` (range-limited). Binding:
`aec3fe152bfc8ad437120e92a55f4b4d87bc5eab` /
`9b474098e5a99ed1bfbd45fa6220c1dd6aadd74e`.

This stage is archived. It does not start F2. Authorization remains
`{"schemaVersion":1,"authorized":false}`.
