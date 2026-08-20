# Stage shell-F3 - Syn status and read-only interface slots

Status: `ACTIVE / S05_INDEPENDENT_PASS_STOP`

Source receipt: the 2026-08-20 F3 first-batch kickoff explicitly starts
S01-S05 in this sister tree, with S01 and S05 independent acceptance stops.
This stage is limited to the existing navigation slots in the new shell.

## Sequence

- [x] S00 preflight: coverage audit and isolated smoke polling hardening
- [x] S01 Syn status slot: v1 read projection into the existing Home slot
- [x] S01 independent acceptance checkpoint (PASS, candidate `e1a89916`, 2026-08-20)
- [x] S02 attention/inbox read-only expansion and Home surface
- [x] S03 project list / ProjectSummary read-only expansion and Projects surface
- [x] S04 secretary brief/history read-only expansion and secretary surface
- [x] S05 audit ledger read-only expansion, audit/settings surfaces, and final checkpoint (PASS, candidate `c68ed3e0`, evidence `840cbc30`, verifier `stage-15-f3-s05-20260820-0820-a3`)

## Stage rules

- The new shell navigation map is authoritative; no second navigation is added.
- The renderer consumes a main-process read-only projection and never spawns,
  touches stdio, or persists Syn-core responses as shell facts.
- S01 uses only the frozen F2 v1 read methods. No contract v1 text or manifest
  is changed, and no provider, model, credential, or business write is used.
- Each slice requires focused tests, a complete normal-hook commit, and two
  isolated no-account Electron generations with screenshot and NDJSON evidence.
- A failed independent checkpoint is repaired only within the named slice
  surface, then requires a new candidate-bound evidence run and reverdict.
- S02's CLI basename preflight correction is part of this slice and does not
  open a separate leaf.
- S02 closed with shell candidate `bfa74b6e`; S03 closed with shell candidate
  `ab15d94c`; S04 closed with shell product `6b4b357a` and evidence
  `d99ccd36`; S05 construction and independent checkpoint are closed with
  PASS; this stage stops here for director disposition and does not open S06.
- Push, compatibility identifiers, supervisor/backend paths, protected WIP,
  and real external business actions remain outside this stage.
