# S05 - Audit ledger and bridge settings slots

Status: `READY_FOR_INDEPENDENT_ACCEPTANCE`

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

- Syn core bridge/freeze: `8a5558b`
- Syn-shell product: `2c92b465`
- Syn-shell isolated evidence: `d83fb36c`
- Frozen addendum SHA-256:
  `0fcad72d192e296d061e45e3bec08d00eb67394de119120ef7d26e5372ae738b`
- Evidence directory: `docs/harness/reports/F3S05-isolated-app-evidence/`

## Independent checkpoint repair

The first S05 checkpoint failed only on the core audit read path: read errors
were converted into a healthy empty projection and path-shaped target refs were
forwarded. The repair now maps read failures to `F2_CORE_REJECTED`, drops path
shaped audit strings, seeds a valid isolated workflow-state fixture, and refreshes
the two-generation evidence. A fresh checkpoint is required.
