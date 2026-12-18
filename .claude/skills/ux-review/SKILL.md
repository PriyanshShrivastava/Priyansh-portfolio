---
name: ux-review
description: Use before calling any change to this portfolio done, or when asked to review or audit the site's UX, accessibility, responsiveness or copy. A concrete checklist to run in the browser.
---

# UX review checklist

Run `npm run dev`, open the page, and check each item. Fix what fails; do not just list it.

## Hierarchy and copy
- [ ] The first thing the eye lands on in each section is its most important element.
- [ ] Copy is short, specific and in first person. No "lorem", no "coming soon", no buzzwords ("passionate", "synergy").
- [ ] Every project row answers "what does this do for someone?" in its first sentence.
- [ ] No duplicated information within a section.

## Affordance
- [ ] Everything that looks clickable is clickable, and everything clickable has a hover and a focus state.
- [ ] External links open in a new tab with `rel="noreferrer"`.
- [ ] No dead links; private repos are not linked.

## Accessibility
- [ ] Tab through the whole page: focus ring visible on every stop, order makes sense, "Skip to content" appears first.
- [ ] Icon-only links and buttons have `aria-label`.
- [ ] Text contrast is at least 4.5:1 in both themes (check `text-muted` on `bg-surface`).
- [ ] Turn on reduced motion in the OS: nothing slides, parallaxes or loops.
- [ ] Images have meaningful `alt`; decorative layers are `aria-hidden`.

## Responsive
- [ ] 375px: no horizontal scroll (`document.documentElement.scrollWidth === innerWidth`), tap targets at least 36px.
- [ ] 768px and 1280px+: grids reflow cleanly, no orphaned single card that looks broken.

## Themes
- [ ] Light and dark both checked; theme persists across reload with no flash.

## Performance
- [ ] `npm run build` passes; no console errors or warnings.
- [ ] Only transform, opacity and filter are animated.

## Anti-slop
- [ ] `node ~/.claude/skills/hallmark/scripts/sloplint.mjs src/index.css src/components/*.jsx src/App.jsx index.html --genre editorial` reports 0 FAIL.
- [ ] No eyebrow labels, no italic or coloured word in a heading, no decorative dots, glows or gradients.
- [ ] Copy uses typographic quotes and apostrophes.
