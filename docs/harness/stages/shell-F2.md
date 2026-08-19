# Stage shell-F2 — shell-core bridge client

Total plan: standalone Syn-shell Harness (`docs/harness/plan.md`)

Goal: the shell starts Syn core as a real `__syn_bridge` child process,
reads identity, writes one stable-member registration, and after the
shell process is destroyed and rebuilt, that write and role context are
restored by core from the same app-data root. The shell holds no local
replica that participates in recovery.

Source receipt: 2026-08-19 director kickoff “F2 壳侧 Kickoff（syn-shell
仓库，shell-F2，一轮完成）”. That kickoff is the explicit start of
shell-F2. This stage does not inherit Syn `stage-16` lifecycle.

Construction leaf `F2A01` is archived. Independent F2 acceptance
(including the two Syn-core rounds) is a later director kickoff and is
not claimed here.

## Leaves

- [x] F2A01 shell-core bridge client (construction closed 2026-08-19;
      archived at `docs/harness/done/2026-08/F2A01-shell-core-bridge-client.md`)

## Closeout (construction only, 2026-08-19)

Done standard of F2A01 is met by real isolated windows and a real
`__syn_bridge` child. Authorization remains
`{"schemaVersion":1,"authorized":false}`. This stage record stays as
the F2 construction ledger until independent acceptance is separately
started. It does not start F3/F4.
