# F0 inventory — observed upstream documentation

Treat every file below as **upstream inventory**. None of it is adopted
Syn product behavior, Syn architecture, or Syn construction authority.

## Root agent / product docs

| Path                                     | Observed role                                              |
| ---------------------------------------- | ---------------------------------------------------------- |
| `README.md`                              | Poracode product readme (agents, features, download links) |
| `AGENTS.md`                              | Poracode contributor rules (pnpm, HeroUI, i18n, providers) |
| `CLAUDE.md`                              | Copy of the same Poracode rules for Claude Code            |
| `CODEX.md`                               | Codex-oriented pointer into the same project               |
| `LICENSE`                                | Apache-2.0; unmodified by F0                               |
| `branding/BRAND.md`                      | Poracode brand guide (F1 input, not Syn skin)              |
| `website/AGENTS.md`, `website/CLAUDE.md` | Website-specific Poracode rules                            |

`AGENTS.md` in this tree is the **Poracode** working rule for editing
this codebase (compiler, i18n, provider isolation). It is not Syn-core
`AGENTS.md` and does not grant Syn construction rights.

Noted drift (inventory only): this tree’s `AGENTS.md` Quick Reference
says pnpm `11.2.2`; `package.json#packageManager` at the frozen SHA is
`pnpm@11.19.0`. F0 does not “fix” that.

## `docs/` in this tree

| Path                               | Observed role                                                                |
| ---------------------------------- | ---------------------------------------------------------------------------- |
| `docs/REMOTE_ARCHITECTURE.md`      | Living Poracode remote/PWA/relay plan (phases 1–5, claimed landings)         |
| `docs/MOBILE_DEV.md`               | iOS/Android dev + pairing                                                    |
| `docs/MOBILE_REVIEW.md`            | Mobile review notes                                                          |
| `docs/RELEASE_MOBILE.md`           | Mobile release                                                               |
| `docs/RELEASE_CHROME_EXTENSION.md` | Chrome extension release                                                     |
| `docs/superpowers/specs/*.md`      | Historical feature specs (project create, notes, worktrees, live activities) |

`REMOTE_ARCHITECTURE.md` describes Poracode remote as if it were the
target architecture. Syn architecture remains Syn-core
`docs/workbench-system-architecture-v1.md`. Where the two disagree
(pairing vs RoleSession, E2E, host allowlist, daemon exposure), Syn
architecture wins for Syn product decisions.

## Other upstream narrative

- `chrome-extension/README.md`, `chrome-extension/CHANGELOG.md`
- `native/activity-bridge/README.md`
- `packages/*/README.md`
- `resources/plugins/*/README.md` (and similar)
- `.agents/docs/*` — Poracode internal agent docs (architecture,
  adapters, i18n, versioning)
- `.agents/skills/*` — Poracode skills (HeroUI, interactive testing,
  provider chat smoke, release notes)

## What this standalone Harness is instead

`docs/harness/**` in **this** tree is the Syn-shell F0 lifecycle
record. It is new, local, and not an upstream Poracode document.
It does not install Harness Lite into Poracode’s own tooling.

## Explicit non-claims

- Upstream “verified end-to-end” sentences are not Syn evidence.
- Upstream mobile/release docs do not authorize F0 mobile or release
  work.
- Upstream remote phase checkmarks are not Syn §5.10 compliance.
