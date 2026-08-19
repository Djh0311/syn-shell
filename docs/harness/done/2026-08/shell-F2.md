# Stage shell-F2 — shell-core bridge client

Status: `CLOSED / SCOPED_PASS / NOT_RELEASED`. Closed 2026-08-20 02:23 by
director decision; supervisor executed the bookkeeping.

Closure basis: construction leaf `F2A01` (commit `f73bb516`) and contract-pin
sync leaf `F2A02` (commit `16f01df3`) are archived. The full-F2 independent
acceptance returned FAIL with a single blocking item on the Syn-core side
(contract-illegal non-empty `capability_permission_refs` / `contact_bindings`
accepted and recorded); Syn-core repaired it in `F2C01R02` (syn commit
`e511726b`), and the scoped re-verdict of 2026-08-20 02:18 returned PASS,
bound to syn `e511726b627aa1207d6d1128e626a34ecd6bbfaa` and syn-shell
`16f01df388e979deeff3246896641e681a6e1c86`, covering the fix, regression,
and the contract pin on both sides.

Goal (met, range-limited): the shell starts Syn core as a real `__syn_bridge`
child process, reads identity, writes one stable-member registration, and
after the shell process is destroyed and rebuilt, that write and role context
are restored by core from the same app-data root. The shell holds no local
replica that participates in recovery.

Source receipt: 2026-08-19 director kickoff “F2 壳侧 Kickoff（syn-shell
仓库，shell-F2，一轮完成）”. This stage does not inherit Syn `stage-16`
lifecycle.

## Leaves

- [x] F2A01 shell-core bridge client (construction closed 2026-08-19;
      archived at `docs/harness/done/2026-08/F2A01-shell-core-bridge-client.md`)
- [x] F2A02 contract-pin sync (archived 2026-08-20; mirror retargeted to
      Syn `e511726b`, contract SHA-256
      `a8249fd91fd1a25da96456bfbf29031075b1fd0a3e18546a953c99147c439c55`)

## Not established by this closure

Core mid-write crash recovery, SIGKILL of the core process, F3/F4/F5,
per-page UI redesign, real providers/accounts/credentials, packaged build,
release, push. Remaining debts stay owned as recorded: launcher
`f2-isolated-electron-smoke.mjs` untimed CDP fetch poll and default node
still v22 (syn-shell toolchain debt); F2A01 report carrier-section
corrections are recorded in
`docs/harness/reports/F2A01-carrier-corrections.md`.

Closure disposition (2026-08-20): this file moved atomically from
`docs/harness/stages/` to `docs/harness/done/2026-08/`.
