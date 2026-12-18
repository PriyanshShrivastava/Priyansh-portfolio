---
name: ui-design
description: Use when building or restyling any section, component or page of this portfolio. Covers the drafting-sheet direction, tokens, typography, layout grid, component conventions, the anti-slop rules and how to add a project.
---

# UI conventions: the drafting sheet

Warm paper, ink, hairline rules, one signal colour, a serif display face and a quiet grotesk. The page is built from type and lines. Its signature is the hero dimension line, "database" to "pixel".

## Tokens (`src/index.css`)

Primitives (`--paper`, `--ink`, `--night`, `--chalk`, `--rule-*`, `--signal-*`) live only in `:root`. Semantic tokens map onto them, and `.dark` remaps them with `var()`:

| Token | Tailwind | Role |
|---|---|---|
| `--bg` | `bg-bg` | page |
| `--surface` | `bg-surface` | one change of paper (About) |
| `--fg` | `text-fg`, `bg-fg` | text, the primary button, the inverted contact band |
| `--muted` | `text-muted` | secondary text, labels |
| `--line` | `bg-line`, `border-line` | every rule |
| `--accent` | `bg-accent` | hover lines, focus ring, selection. Nothing else |

## Type

- Display: Newsreader 400, roman, `leading-[0.92]` to `[0.95]`, slight negative tracking. Section heads `text-5xl md:text-6xl`.
- A heading is one weight, one style, one colour. No italic or accent word.
- Body: Geist 17px, `text-wrap: pretty`. Labels: `text-sm text-muted`, sentence case. No mono, no uppercase tracking, no eyebrows.
- Numbers: `tabular-nums`.

## Layout

- Container: `mx-auto max-w-6xl px-5 md:px-10`. Full-bleed rules may break out of it (hero).
- Section rhythm: `py-24 md:py-36`. Two-column sections use `md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]`.
- Open a section with the heading itself, a drawn rule, or a pinned heading. Never a label above a heading.
- Lists are rows separated by `Rule`s, not cards. No border radius anywhere; the button is square.

## Components

- Primary action: `bg-fg text-bg px-6 py-3.5 text-[15px] font-medium`. One per screen, never two filled buttons side by side.
- Secondary action: a `.rule-link`. Inline links: `.draw-link` or `.rule-link`.
- Tables of facts: `dl` with hairline borders (the hero title block, the skills list).

## Never

Glow blobs, gradients, grain, cards, pills, pulsing status dots, icon coins, marquees, arrows glued to link text, middle-dot meta strings, emoji, invented numbers or testimonials, `transition-all`.

## Adding a project

Edit `NOW_BUILDING` in `src/content.js` only: a one-sentence `description` that says what it does for someone, a `stack` array, a `status`. Link `github` only for public repos. The hero title block shows the first three names, so order the list by importance.
