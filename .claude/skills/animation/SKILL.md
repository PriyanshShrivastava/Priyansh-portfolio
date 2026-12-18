---
name: animation
description: Use when adding or changing any animation, transition, hover effect, scroll effect or micro-interaction on this portfolio. Covers the line-drawing motion language, the Motion (motion/react) and Lenis patterns, timings, easing and reduced-motion rules.
---

# Animation on this site: lines that draw

The site is a drafting sheet, and its motion is a pen drawing on it. Text never flies, fades or blurs in; it is simply there. What moves is line: rules draw across, underlines draw in, a gauge fills, a dimension line is measured out. If a proposed animation is not a line, it probably does not belong.

## Toolbox (already installed, add nothing)

- `motion/react`: `motion.*`, `useScroll`, `useSpring`, `useMotionValueEvent`, `useReducedMotion`
- `lenis`: smooth scroll, set up once in `src/App.jsx`
- CSS transitions on `transform` and `background-size` for hover lines

## House patterns (reuse before writing new ones)

| Pattern | Where | Use for |
|---|---|---|
| `<Rule />` | `ui.jsx` | Every divider. Draws left to right on first view (`axis="y"` draws downward, `onLoad` draws on mount). The page's one reveal |
| Construction lines | `Hero.jsx` | Two full-bleed `Rule onLoad` around the name |
| Dimension line | `Hero.jsx` `DimensionLine` | The signature: halves grow out from the centre label, then end ticks drop. One per page |
| Row hover line | `NowBuilding.jsx` `Row` | An accent hairline scaling across a row's top edge (`group-hover:scale-x-100`), name nudges 8px right |
| Scroll gauge | `NowBuilding.jsx` | A vertical line filled by `useScroll` + `useSpring`, a tick per item, an index readout updated through `useMotionValueEvent` |
| `.draw-link` | `index.css` | Links whose underline draws in on hover/focus (`background-size` 0 to 100%) |
| `.rule-link` | `index.css` | Links underlined at rest whose line turns accent on hover |
| Journey spine | `Journey.jsx` | A vertical line filled by scroll; each stop's node fills as the spine reaches mid-screen (`useInView`), and a tick draws from spine to text |
| Note lead rule | `NowBuilding.jsx` | A 20px accent rule before each note that stretches (`scale-x-[2.2]`) on row hover while the note slides 16px |
| Field line | `index.css` `.field-line` | An accent line drawing under a form field on focus |
| Running-head rule | `App.jsx` | The sticky header's hairline draws on load |
| Ink-splash theme | `ui.jsx` `ThemeToggle` | View Transitions API masked by `/ink-splash.svg`, from the press point. Copied from Miraiko Studio; keep them in sync |

## Timing and easing

- Ease: `EASE` (`[0.22, 1, 0.36, 1]`) in JS, `cubic-bezier(0.22,1,0.36,1)` in CSS. No springs on UI except smoothing a scroll value.
- Rules: 1.1 to 1.4s. Hover lines: 0.5 to 0.7s. Colour changes: 0.25 to 0.3s.
- Stagger rules by 40 to 60ms (`index % 4`), never more than about 250ms in total.
- Animate only `transform`, `opacity` and `background-size`. Never `width`, `height`, `top`, `left` or `transition-all`.
- Scroll-linked lines only (the gauge, the journey spine). No parallax, no scroll progress bar, no marquee.

## Rules

1. Reduced motion: every Motion line checks `useReducedMotion()` and renders fully drawn (`initial={false}`); the CSS media query zeroes transitions; Lenis is skipped. Keep all three.
2. Scroll-driven values stay motion values; if React state must follow scroll, update it only when the value changes bucket (see the gauge).
3. `whileInView` always uses `viewport={{ once: true }}`.
4. Decorative lines are `aria-hidden="true"`.
5. Check at 375px: hover-only lines are a bonus, never the only cue.
