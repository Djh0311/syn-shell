# F2A01 commit gate and toolchain debt

Date: 2026-08-19
Leaf: F2A01 (construction already archived; this file is commit-gate
bookkeeping only)
Stage: `shell-F2` (not closed; independent acceptance not started)
Path taken: **A** (full pre-commit hooks)

## What blocked the hook

The pre-commit sequence is `lint-staged` (oxlint + oxfmt) then
`pnpm exec tsc --noEmit`. Lint-staged had already passed twice on the
staged F2A01 files. The second step failed with **84** `tsc` errors,
**zero** of them in F2 files.

All 84 came from `packages/codex-protocol/generated/` never having been
produced, because `node_modules/.bin` lacked the pinned
`@openai/codex` 0.144.5 binary. That package's types are generated at
install time.

## Root cause

- Default user `node` on this machine is `v22.23.2` (`~/.local/bin/node`).
- The repository `engines.node` is `>=24.10.0` (`.nvmrc` is `24`).
- The original `pnpm install` that populated `node_modules` ran under
  Node 22, so the install-time Codex codegen step did not produce
  `generated/`.
- This is **syn-shell toolchain debt from before F2**, not an F2
  product defect. On Node 22, every commit on this machine fails the
  typecheck hook the same way.

## Path A — what this round actually changed

No nvm/fnm/volta was present. Node `v24.19.0` was already installed as
a user-level tree at
`/home/synadmin/.local/share/node-v24.19.0-linux-x64` (the same binary
used for F2A01 isolated-window evidence). This round did **not** sudo
and did **not** replace the `~/.local/bin/node` → v22 symlink.

Session PATH was pointed at the v24.19.0 `bin` directory, then:

| Step                                      | Result                                                                                                            |
| ----------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `node -v`                                 | `v24.19.0`                                                                                                        |
| `pnpm install --frozen-lockfile`          | exit 0, pnpm 11.19.0                                                                                              |
| `git diff -- pnpm-lock.yaml package.json` | empty (zero-byte change)                                                                                          |
| `pnpm run codex-protocol:gen`             | exit 0; wrote `packages/codex-protocol/generated/index.ts` (6187 bytes) and `generated/v2/index.ts` (42725 bytes) |
| `pnpm exec tsc --noEmit -p tsconfig.json` | exit 0; **0** errors (was 84)                                                                                     |
| F2 paths in tsc                           | none                                                                                                              |
| Staged F2A01 set                          | still exactly 28 files; contents not rewritten                                                                    |

`packages/codex-protocol/generated/` is gitignored install-time output.
It is not part of the F2A01 commit.

## Remaining debt (not F2)

- Default interactive `node` is still `v22.23.2` via `~/.local/bin/node`.
  A shell that does not put v24.19.0 first on PATH will recreate the
  missing-`generated/` failure on the next install or hook run.
- There is still no nvm/fnm/volta pin for this repo; `.nvmrc` exists
  but is unused by a version manager.
- Ownership: **syn-shell toolchain**, not F2 product, not Syn-core.

## Negative

This file does not start F3/F4, does not close independent F2
acceptance, and does not change `src/supervisor` or any dependency
version.
