# F2A01 report — carrier-section corrections (recorded 2026-08-20)

This note corrects two statements in the F2A01 construction report without
rewriting the archived report itself, following the established correction
convention. Both were called out by the 2026-08-20 scoped re-verdict as
bookkeeping debts.

1. Branch name. The F2A01 report's carrier section said the working copy was
   on local `master`. The branch is `syn` (renamed from `master` on
   2026-08-18; it tracks `origin/syn`). All F2A01/F2A02 commits are on `syn`.

2. Write-surface omission. The report's carrier list omitted four files that
   were part of the F2A01 change and were verified to belong to it:
   `src/main/main.ts` (SynCoreClient wiring behind explicit env config),
   `src/shared/contracts.ts` (mirror re-export), `.gitignore`
   (`.f2-isolated/` scratch exclusion), and `docs/harness/checks.json`
   (shell-F2 check registration). The authoritative write surface is the
   diff of commit `f73bb516b5ad4127e55c447f79e588cb1426bac6` (28 paths plus
   the toolchain-debt report committed with it).

Nothing else in the F2A01 report is corrected by this note. Its evidence and
conclusions stand as accepted by the full-F2 acceptance and the 2026-08-20
scoped re-verdict (PASS, bound to syn-shell `16f01df3`).
