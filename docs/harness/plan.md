# Syn-shell standalone Harness — shell-F0

This is a **minimal standalone** Harness record for the sister working tree
`/home/synadmin/workspace/syn-shell`. It is **not** the Syn-core Harness, does
not inherit Syn `stage-14` / `stage-15` / M5 / M6 lifecycle, and does not
adopt upstream Poracode documentation as Syn product behavior.

## Current chain

- Open stage: `shell-F0` (`docs/harness/stages/shell-F0.md`)
- Sole current leaf: `F0A01-source-ingress-and-build-baseline`
- Authorization: closed exact two-field form (`docs/harness/authorization.json`)
- Report status for the current leaf: `AWAITING_INDEPENDENT_ACCEPTANCE` after
  the candidate-bound evidence commit; this plan does not close the leaf.

## Scope of this Harness

F0 only: source-ingress and build-baseline documentation/lifecycle.

In scope:

- Apache NOTICE without modifying upstream LICENSE
- Frozen upstream SHA, source URL, license fact, local remote fact
- Module map, navigation slot map, remote/relay security inventory,
  retain/prune inventory, Poracode brand-replacement inventory
- Upstream documentation treated as inventory
- Reproducible no-account/no-provider local checks, recorded truthfully

Out of scope (not started, not authorized here):

- F1 branding implementation
- F2 Syn-core interface contract freeze or implementation
- F3/F4/F5
- M6 / stage-15
- Syn-core integration
- Renderer or runtime source change
- Package metadata, branding assets, dependencies, or LICENSE edits
- Creating a fake fork remote
- Distribution, release, mobile, relay/server, remote pairing, provider,
  account, connector, or network-business actions

## Parallel-line fact (not a Syn-core status claim)

The user authorized F0 to run **now** in this sister tree in parallel with
the Syn-core M5 repair loop. That authorization does **not** mean M5 passed,
`stage-14` closed, `stage-15` active, or F2 authorized. Those facts live
only in the Syn-core repository and are not asserted here.

## Next

Independent acceptance of F0A01. This plan does not start F1.
