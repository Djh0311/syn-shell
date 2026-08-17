# F1 inventory — Syn visual style tokens

Extracted 2026-08-17 from the **read-only** Syn-core frontend
`prototypes/productized-desktop-shell/src/styles.css` `:root` block
(G1 纸墨正典, 2026-07-20). This file is the F1 source of truth for
what was lifted. It is not Syn product canon and does not authorize
per-page restyle.

## Color (paper / ink)

| Token                   | Syn value                | Role                    |
| ----------------------- | ------------------------ | ----------------------- |
| `--bg`                  | `#f3f0ea`                | Page rice-paper         |
| `--bg-subtle`           | `#ede9e1`                | Recessed paper          |
| `--panel`               | `#faf8f4`                | Card / panel            |
| `--panel-soft`          | `#f0ede6`                | Soft panel              |
| `--panel-raised`        | `#ffffff`                | Raised card             |
| `--shell`               | `#ebe5d4`                | Shell / sidebar paper   |
| `--ink-deep`            | `#1c1f24`                | Primary text            |
| `--ink-mid`             | `#4a4d54`                | Secondary text          |
| `--ink-light`           | `#8a8a85`                | Meta / muted            |
| `--hair`                | `rgba(28, 31, 36, 0.1)`  | Hairline                |
| `--hair-2`              | `rgba(28, 31, 36, 0.18)` | Stronger line           |
| `--accent`              | `#2a6b5e`                | Teal seal               |
| `--accent-strong`       | `#1b4f45`                | Pressed / strong accent |
| `--accent-bg`           | `#eaf4f1`                | Accent wash             |
| `--vermil` / `--danger` | `#a14242`                | Danger                  |
| `--warning`             | `#8a4010`                | Warning                 |
| `--run`                 | `#1a5c8a`                | Running / info          |
| `--tea`                 | `#6e7f5b`                | Candidate / garden      |

## Texture

Syn surfaces are **rice paper**, not cool grey glass:

- Page wash: `radial-gradient(circle at 12% 8%, rgba(155, 125, 74, 0.14), transparent 28%)` over `#f7f1e3 → #e8dfcd`
- Cards: white/52% on paper, 14px-ish radius, `0 1px 2px rgba(26, 28, 26, 0.06)`
- No indigo moonlight, no Poracode `#5f6cd9`

## Typography

| Token                    | Syn value                                    | Role                    |
| ------------------------ | -------------------------------------------- | ----------------------- |
| `--font-serif`           | Songti SC / STSong / serif                   | Titles, secretary prose |
| `--font-sans`            | -apple-system / PingFang SC / Helvetica Neue | Chrome, labels          |
| `--font-mono`            | SF Mono / ui-monospace / Menlo               | Code, paths, numbers    |
| `--text-sm`…`--text-2xl` | 12 / 13 / 15 / 17 / 22 px                    | Dense chrome scale      |
| `--text-body`            | 16px                                         | Reading / editing only  |

This host has no Songti / PingFang. F1 maps serif to Liberation Serif
(+ Songti as preferred when present) and keeps bundled Geist as the
Latin sans fallback so chrome stays readable on WSL.

## Spacing / radius

| Token                          | Syn value                            |
| ------------------------------ | ------------------------------------ |
| `--space-1`…`--space-6`        | 4 / 8 / 12 / 16 / 20 / 24 px         |
| `--r-sm` / `--r-md` / `--r-lg` | 6 / 8 / 12 px                        |
| `--shadow`                     | `0 1px 2px rgba(26, 28, 26, 0.06)`   |
| `--shadow-lg`                  | `0 12px 40px rgba(26, 28, 26, 0.10)` |

F1 applies radius on the global modal token and does **not** rewrite
per-component Tailwind spacing.

## Dark variant (derived, not present in Syn frontend)

The Syn frontend is light-only (`color-scheme: light`). F1 derives a
matching ink-paper dark so the existing appearance toggle still works:

| Anchor            | Dark value            |
| ----------------- | --------------------- |
| bg / content      | `#1c1f24` / `#181b20` |
| surface / sidebar | `#24282e` / `#1a1d22` |
| fg                | `#f3f0ea`             |
| accent            | `#7eb6aa`             |
| accentFg          | `#1c1f24`             |
| border            | `#3d4248`             |

## Mapping onto the shell token set

| Shell CSS var            | Syn light                                    | Syn-derived dark |
| ------------------------ | -------------------------------------------- | ---------------- |
| `--background`           | `#f3f0ea`                                    | `#1c1f24`        |
| `--foreground`           | `#1c1f24`                                    | `#f3f0ea`        |
| `--surface`              | `#faf8f4`                                    | `#24282e`        |
| `--accent`               | `#2a6b5e`                                    | `#7eb6aa`        |
| `--accent-foreground`    | `#faf8f4`                                    | `#1c1f24`        |
| `--border`               | `#c8c2b4`                                    | `#3d4248`        |
| `--sidebar-background`   | `#ebe5d4`                                    | `#1a1d22`        |
| `--content-background`   | `#f3f0ea`                                    | `#181b20`        |
| `--muted`                | `#8a8a85` (then contrast-derived in presets) | derived          |
| `--warning` / `--danger` | `#8a4010` / `#a14242`                        | kept semantic    |

Default appearance becomes **light** so the first paint is paper, not
Poracode moonlight. Other catalog presets (Catppuccin, GitHub, …) stay.
`poracode-legacy` remains the previous Poracode look as a selectable
theme, not the default.

## What F1 does not lift

- Per-page class names, rail widths, or old Tauri layout
- Object-page grids, skill/harness chrome, brand-home-button layout
- Any Syn typed-read-model or role chrome (that is F3)
