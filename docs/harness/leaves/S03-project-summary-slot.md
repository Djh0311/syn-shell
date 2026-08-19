# S03 - Project list and ProjectSummary slot

Status: `CURRENT / CONSTRUCTION_OPEN`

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
push, or S04/S05 implementation.
