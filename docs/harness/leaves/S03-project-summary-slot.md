# S03 - Project list and ProjectSummary slot

Status: `DONE / CONSTRUCTION_CLOSED`

Implementer: Codex fallback (Grok unavailable: provider quota error).
Codex review: PASS against all four done-standard items.

Carrier commits:

- Syn core `2d2dfd9` and `84f3708` (M1 read port, v2 project addendum,
  fixture case)
- syn-shell `ab15d94c` (project projection, sidebar surface, tests, locales)
- syn-shell `ebd74c47` (two-generation isolated evidence)

Evidence: `docs/harness/reports/F3S03-isolated-app-evidence/` contains both
window PNGs, ready receipts, identity/NDJSON pairs, timeline, and a passing
launcher receipt. The v2 project method returned `F2_OK` in both generations;
the same project id was restored and the summary-unavailable state was shown
without leaking source refs or paths.

Implementer: Codex fallback while Grok is unavailable; keep the fallback
limited to this leaf's exact write surface.

## Goal

Expose the core-owned read-only project registry and ProjectSummary projection
through the existing Projects/sidebar surface. The main process owns the
Syn-core client and returns a filtered in-memory projection; renderer behavior
must not become coordination truth and existing project/thread/composer
interactions remain intact.

## Allowed write surface

- Syn core project-index read projection and the new v2 read method/addendum
- shell typed bridge client/projection and main-local IPC wiring
- the existing Projects/sidebar surface and direct tests
- affected locale catalogs
- bounded isolated smoke evidence and S03 Harness records

## Done standard

1. A v2 read-only project list/summary method is wired in core, uses
   `CORE_LOCAL_NO_PROVIDER`, has explicit empty params and stable error examples,
   and leaves F2 v1 prose/manifest unchanged.
2. The main process exposes only scrubbed project id, alias/display ref,
   summary freshness/count fields, and declared unavailable/error states; no
   renderer spawn, stdio, response persistence, or write path is added.
3. The existing Projects/sidebar slot visibly consumes loading, ready,
   unavailable, and error states without adding navigation; focused tests pass.
4. A normal-hook product commit, production build, and two-generation isolated
   no-account screenshot/NDJSON evidence are recorded.

## Not allowed

No provider/model/credential calls, project writes, thread/composer changes,
new navigation, compatibility identifiers, protected supervisor/backend paths,
or push.
