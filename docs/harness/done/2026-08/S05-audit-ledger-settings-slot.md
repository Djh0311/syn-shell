# S05 - Audit ledger and bridge settings slots

Status: `ACCEPTED / INDEPENDENT_PASS`

Implementer: Codex fallback while Grok is unavailable; the fallback is limited
to this leaf's exact write surface.

## Goal

Expose the bounded core-owned audit ledger projection in the existing Home
surface and show the explicit read-only local bridge configuration in the
existing General Settings surface. This slice has no audit write, send,
provider, model, or new navigation path.

## Allowed write surface

- Syn core audit ledger read projection and the new v2 read addendum
- shell typed bridge client/projection and main-local IPC wiring
- the existing Home audit slot and General Settings row, with direct tests
- affected locale catalogs
- bounded isolated smoke evidence and S05 Harness records

## Done standard

1. A frozen v2 `audit.ledger_snapshot` read method returns a bounded list of
   event refs/types/targets/timestamps and revision plus an explicit read-only
   bridge configuration; empty params and stable error examples are recorded.
2. The main process exposes loading, ready, unavailable, and error states;
   renderer code only consumes the IPC projection and does not persist it or
   access provider/model/body/path data.
3. The existing Home slot visibly consumes the audit projection and the
   existing General Settings surface shows the bridge configuration, with
   focused tests and unchanged quick-composer behavior.
4. A normal-hook product commit, production build, and two-generation isolated
   no-account screenshot/NDJSON evidence are recorded.
5. The final independent checkpoint package validates S01-S05 and remains
   open after PASS for the supervising director.

## Not allowed

No audit or settings write, message send, provider/model/credential calls,
external business writes, new navigation, compatibility identifiers,
protected supervisor/backend paths, push, or S06 implementation.

## Candidate

- Syn core bridge/freeze: `efb99eb`
- Syn-shell product: `2c92b465`
- Syn-shell isolated evidence: `840cbc30`
- Frozen addendum SHA-256:
  `0fcad72d192e296d061e45e3bec08d00eb67394de119120ef7d26e5372ae738b`
- Evidence directory: `docs/harness/reports/F3S05-isolated-app-evidence/`

## Independent checkpoint repair

The first S05 checkpoint failed only on the core audit read path: read errors
were converted into a healthy empty projection and path-shaped target refs were
forwarded. The second checkpoint confirmed fail-closed behavior and real
evidence, then found two remaining filesystem routes: knowledge-vault path
segments folded into event IDs and single-segment target refs. The final repair
projects knowledge event IDs as opaque hash/timestamp refs, drops filesystem
target refs, extracts the mapping into a reachable pure function with a 24-entry
tail test, and seeds one real-shaped event for both isolated generations. The
refreshed evidence renders one scrubbed audit entry in each screenshot and
contains no path-shaped data. The independent checkpoint
`stage-15-f3-s05-20260820-0820-a3` returned `VERDICT: PASS` on 2026-08-20 and
the package remains open under `/tmp/syn-f3-s05-gates-final/open/` by protocol.

The verifier recorded one non-blocking follow-up debt: a parseable workflow
state with a wrong-typed `audit_events` field currently projects an empty list
instead of failing closed. It is outside this leaf's done standard and remains
unimplemented; no S06 or broader hardening is opened here.
