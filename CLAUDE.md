# Priyansh Shrivastava, portfolio

Personal site at https://www.priyanshshrivastava.in. A single page: hero, Now building, Career journey, About + skills, Archive, Writing, Contact (with a form).

**Design direction: a drafting sheet.** Warm paper under a desk-lamp gradient, a fine grain, a drafting grid behind the hero and contact band, ink, hairline rules that draw themselves, one signal colour. The signature is the hero dimension line that measures the work from "database" to "pixel". Everything is type and lines; there are no cards, glows, gradients or icon badges.

## Stack

- Vite + React 19 (plain JSX, no TypeScript, no router)
- Tailwind CSS 4 through `@tailwindcss/vite`; there is no `tailwind.config.js`
- `motion` (import from `motion/react`) for all animation, `lenis` for smooth scroll
- `lucide-react` for the theme-toggle and select icons only; social links are text
- Hosted on Vercel; `vercel.json` rewrites every path except `/api/*` to `index.html`
- Contact form: `api/contact.js` is a Vercel Function that sends through Resend. `vite.config.js` serves the same handler at `/api/contact` in `npm run dev`. Env vars are in `.env.example` (`RESEND_API_KEY` is required; put it in `.env.local` locally and in Vercel's project settings)
- Resume: `public/Priyansh_Shrivastava_Resume.pdf`; replace the file to update it, the links follow `PROFILE.resume`

## Commands

```bash
npm run dev       # http://localhost:5173
npm run build     # must pass before any commit
npm run preview
```

## Where things live

| What | Where |
|---|---|
| All copy: profile, projects, journey, archive, skills, writing, socials, contact | `src/content.js` |
| Colours and fonts (design tokens), link styles | `src/index.css` (`:root`, `.dark`, `@theme inline`) |
| Shared pieces: `Rule` (self-drawing hairline), `ThemeToggle` (ink-splash switch from Miraiko Studio), `EASE` | `src/components/ui.jsx` |
| Link styles `.draw-link`, `.rule-link`; form fields `.field` + `.field-line`; theme switch and view-transition CSS | `src/index.css` |
| Career journey (scroll-drawn spine) | `src/components/Journey.jsx` |
| Hero: construction lines, title block, dimension line | `src/components/Hero.jsx` |
| Now building index + scroll gauge | `src/components/NowBuilding.jsx` |
| About, Archive, Writing, Contact form and footer | `src/components/Sections.jsx` |
| Sticky running head (nav), Lenis | `src/App.jsx` |
| Contact endpoint | `api/contact.js` |

## Rules

1. **Content is data.** Adding or updating a project means editing `NOW_BUILDING` in `src/content.js`; components never hardcode copy. Each entry needs `name`, a short `tagline` (one sentence, what it is), a `description` (one or two sentences of detail), a one-line witty `note`, `stack`, `status` (`building` | `live` | `experiment`), and optional `live`, `github`. Career stops go in `JOURNEY`, oldest first, and must match the resume. Use typographic apostrophes (’) in copy. Only link repos that are public.
2. **Tokens, not hex.** Use `bg-bg`, `text-fg`, `text-muted`, `border-line`, `bg-surface`, `text-accent`. Raw colours exist only as primitives in `:root`; `.dark` maps semantics to primitives with `var()`. The accent is for drawn lines on hover, focus and selection only.
3. **Type system.** Headings are Newsreader (h1 to h3 get it from base CSS; elsewhere `font-display`), roman, one weight, one colour: never an italic or coloured word inside a heading. Body is Geist. Labels are Geist `text-sm text-muted`, sentence case, untracked: no eyebrows, no uppercase tracked labels, no mono. Figures use `tabular-nums`.
4. **Motion is lines.** Text never animates in; rules draw (`Rule`), links underline (`.draw-link`), the gauge and the journey spine fill, field lines draw on focus, notes' lead rules stretch on hover, the theme spreads as an ink splash. Use `EASE` for every transition and follow `.claude/skills/animation/SKILL.md`.
5. **Accessibility is not optional.** Every icon-only link has an `aria-label`. Reduced motion is honoured by `MotionConfig reducedMotion="user"`, `useReducedMotion()` in every line component, the CSS media query and the Lenis guard; keep all four. Never nest `<a>` in `<a>`.
6. **Both themes, three sizes.** Check every change in light and dark mode at 375px, 768px and desktop. Two-column sections switch on at `lg`, not `md`.
9. **Voice.** Professional first, witty second: one dry line per item at most, never at anyone's expense, never an invented fact or promise.
7. **No new dependencies** for anything a few lines of Motion or Tailwind can do.
8. **Anti-slop check.** Before finishing a visual change, run `node ~/.claude/skills/hallmark/scripts/sloplint.mjs src/index.css src/components/*.jsx src/App.jsx index.html --genre editorial` and fix every FAIL. Never: glow blobs, gradients, cards in cards, pulsing status dots, `transition-all`, icon coins, invented metrics.

## Skills in this repo

- `.claude/skills/animation`: motion patterns, timings and what to avoid
- `.claude/skills/ui-design`: layout, type, color and component conventions
- `.claude/skills/ux-review`: the checklist to run before shipping a change
