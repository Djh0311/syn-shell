# F0 inventory — upstream source, license, local remote

Status: inventory only. Not a published fork, not a Syn product release.

## Frozen upstream

| Field                     | Fact                                                      |
| ------------------------- | --------------------------------------------------------- |
| Source URL                | `https://github.com/SDSLeon/lightcode.git`                |
| Exact SHA                 | `040907a1230d22941c2718aeabce7aa3c7b7d8f4`                |
| Subject                   | `fix(codex-settings): use pill styling for window labels` |
| Author                    | Serhii Vecherenko `<sdsleon999@gmail.com>`                |
| Commit date               | 2026-08-17 00:48:07 -0700                                 |
| Local HEAD at F0 open     | same SHA (verified `git rev-parse HEAD`)                  |
| Tracked files at that SHA | 3051                                                      |

F0 does not fetch, reset, rebase, merge, or push. The SHA is the
clean upstream baseline named by the user.

## License fact

| Field                  | Fact                                                       |
| ---------------------- | ---------------------------------------------------------- |
| Declared license       | Apache-2.0 (`package.json#license`, root `LICENSE`)        |
| LICENSE copyright line | `Copyright 2025-present Serhii Vecherenko`                 |
| LICENSE last commit    | `eb27ee26ec1ad0a38ac7c7c040954b80388bbd47`                 |
| Upstream NOTICE        | absent at the frozen SHA                                   |
| F0 NOTICE              | added at repository root; does not modify `LICENSE`        |
| Trademark              | Apache §6 does not grant Poracode / Pora / Lightcode marks |

Apache-2.0 permits modification, rename, and commercial use of the Work
when LICENSE/NOTICE attribution is kept. It does **not** license the
Poracode brand. Brand replacement is F1, not F0.

## Local remote fact

| Field               | Fact                                                        |
| ------------------- | ----------------------------------------------------------- |
| Working tree        | `/home/synadmin/workspace/syn-shell`                        |
| Branch              | `master`                                                    |
| `origin` URL        | `https://github.com/SDSLeon/lightcode.git` (fetch and push) |
| `origin` fetch spec | `+refs/heads/*:refs/remotes/origin/*`                       |
| Other remotes       | none                                                        |
| Fake fork remote    | **not created**                                             |
| Push performed      | **no**                                                      |
| Origin reconfigured | **no**                                                      |

This tree is a local sister working copy of the public upstream. It is
not a GitHub fork remote and not a Syn-published origin. Syn-core should
cite this path and the frozen SHA; it must not treat `origin` as a Syn
remote.

## Repository shape (F0 confirmation)

The adoption plan suggested a sister repository such as
`/home/synadmin/workspace/syn-shell` with independent git history.
Observed fact matches that shape: a full clone of lightcode, not a
subtree of Syn-core, not a vendor copy inside `/home/synadmin/workspace/syn`.
Final Syn-core citation remains a Syn-core documentation act and is not
done in this tree.

## What F0 added

Only `NOTICE` and `docs/harness/**`. No renderer/runtime/source, package
metadata, branding asset, LICENSE, or dependency change.
