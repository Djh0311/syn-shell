# F2A02 sync contract pin

Stage: `shell-F2` (pin follow-on; construction of F2A01 remains closed)

Goal: retarget the typed contract mirror to Syn `e511726b`, whose
`docs/contracts/f2-shell-core-bridge-v1.md` now names
`F2_FORBIDDEN_AUTHORITY_INPUT` for non-empty
`capability_permission_refs` and `contact_bindings`. Types and pin
constants only. No new client logic.

Status: archived 2026-08-20 after pin retarget. This file is no
longer a current leaf. Independent F2 acceptance is a later director
kickoff and is not claimed here. Authorization stays
`{"schemaVersion":1,"authorized":false}`. This leaf does not start
F3 or any later stage.

## Predeclared write surface

- `src/shared/contracts/f2-shell-core-bridge.ts`
- `docs/harness/plan.md`
- `docs/harness/checks.json`
- `docs/harness/leaves/F2A02-sync-contract-pin.md` (this file; archived
  atomically at closeout)

## Not allowed to touch

- `/home/synadmin/workspace/syn`
- any file outside the write surface above
- push

## Done standard

1. Confirm syn HEAD is `e511726b` (or checkout that commit read-only).
2. `sha256sum docs/contracts/f2-shell-core-bridge-v1.md` on that commit.
3. Update mirror header + `F2_CONTRACT_SHA256` +
   `F2_CONTRACT_PRODUCT_COMMIT = "e511726b"`. Sync type comments for
   the two fields if present. No new logic.
4. Full-hook commit with Node v24.19.0 on PATH. No `--no-verify`.
5. Report the syn-shell commit SHA. No push.

## Measured pin (this leaf)

- Syn HEAD: `e511726b627aa1207d6d1128e626a34ecd6bbfaa`
- Contract SHA-256:
  `a8249fd91fd1a25da96456bfbf29031075b1fd0a3e18546a953c99147c439c55`
- `F2_CONTRACT_PRODUCT_COMMIT`: `e511726b`
