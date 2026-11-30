# Problems and Caveats

**Plan:** Portfolio build (React, Vite, TypeScript)
**File:** 02-problems-and-caveats
**Created:** 2026-11-30

---

## A. Identity, git and secrets

| # | Risk | Resolution |
|---|---|---|
| A1 | Global git identity is `hiren-07 / hirenvaghela22@gmail.com`. A first commit without a local override would be authored by the wrong person. | Session 1 sets repo-local `user.name` and `user.email` BEFORE the first commit and verifies with `git log -1 --format=%an,%ae`. |
| A2 | `ssh git@github.com` authenticates as a different key. Pushing to the plain host would use the wrong account. | Remote URL is always `git@github-kishanhirani:kishanhirani/kishan-portfolio.git`. Session 10 verifies with `ssh -T git@github-kishanhirani` (expected greeting names `kishanhirani`). |
| A3 | `gh` is not installed; repo creation path is undecided. | Session 10 asks Kishan to pick: create the empty private repo in the GitHub web UI (simplest, nothing to install) or use a scratchpad `gh` after browser login. No token is stored in the repo or in shell history. |
| A4 | Secrets or the phone number leaking into metadata. | `.gitignore` covers `.env*`, `.wrangler`. A grep check in Session 9 asserts no phone pattern and no token pattern in `src/`, `public/`, `index.html`. |
| A5 | Co-author or tool attribution trailers in commits. | Commits carry no attribution lines (user's global rule). |
| A6 | The first push, first deploy and any DNS change are outward-facing. | Each is its own session and starts with an explicit confirmation question. |

## B. Content rules (from handoff CLAUDE.md)

| # | Risk | Resolution |
|---|---|---|
| B1 | Invented facts, metrics or logos. | All copy lives in `src/data/*.ts` copied verbatim from `docs/content.md`. A test asserts key strings match. |
| B2 | Em dashes or emojis in copy. | Automated grep over `src/` and `index.html` in Sessions 2, 5 and 9. |
| B3 | LVL UP and Calendar Budget must not say "built from scratch". | Data type has an explicit `builtFromScratch: boolean`; badge text is derived. A test asserts the two cases. |
| B4 | AI walkthrough must be labelled "Illustrative walkthrough, not a live connection." | Rendered visibly next to the walkthrough; checked in Session 5. |
| B5 | Real data visible in screenshots (agency name, street address, "Denver", "Test user", "23, Check, Check", transactions "10" and "231"). | Not fixable in code. Surfaced as a pre-launch question in Session 11. Plan offers swapping screenshots; nothing is decided by the agent. |
| B6 | Client permission to describe each project publicly. WhatsApp bot has no screenshot. | Pre-launch checklist question in Session 11. |
| B7 | Only images from `public/screens/`. No raw screenshots. | Copy exactly the 16 files; a check lists `public/` and compares filenames. |

## C. Design and engineering

| # | Risk | Resolution |
|---|---|---|
| C1 | The mockup is Framer-era: container queries on a wrapper, per-section faked rails, 1400px border hack, inline positions. A line-by-line port would be fragile. | Rewrite. Layout uses semantic sections, CSS Grid and normal media queries. The route line is a single SVG engine (Session 6). |
| C2 | Route line geometry depends on layout, and layout changes with fonts, images and viewport. | Engine measures station and section positions from the DOM with `ResizeObserver` after fonts load and images have fixed width and height. Falls back to static segments if measurement fails. Verified at 1440, 810, 390. |
| C3 | Sticky stacking panels: a panel taller than the viewport must scroll fully before pinning; no sticking on phone. | Per-panel `top` computed as `min(headerOffset, viewportHeight - panelHeight)` via a small hook; phone uses `position: relative`. Verified by scroll screenshots. |
| C4 | Scroll-driven line and scroll dot can cause layout jank and hurt Lighthouse performance. | Only transforms and `stroke-dashoffset` are animated, one `requestAnimationFrame` listener, passive scroll handlers, no layout reads inside the scroll handler. |
| C5 | Reduced motion must show everything complete and static. | `prefers-reduced-motion` handled in CSS and in a `useReducedMotion` hook: line fully drawn, no drop or settle, ticker becomes a wrapped list, AI steps complete at once. |
| C6 | Dark mode could break the "big solid color fields" identity and contrast of colored panels. | Dark mode only re-skins the neutral surfaces (daylight, white, cards, text on them). The six line colors and their text colors never change. Contrast is checked per surface in both themes (WCAG AA). Theme stored in `localStorage` inside try/catch, defaults to `prefers-color-scheme`. A pre-paint inline script avoids a flash. |
| C7 | Deep links and scroll-spy with sticky panels can highlight the wrong legend item. | Scroll-spy uses `IntersectionObserver` on sections with a mid-screen root margin. Hash anchors use `scroll-margin-top` equal to the nav height. Verified by navigating to each hash. |
| C8 | Lightbox accessibility. | Native `<dialog>` with focus return, Escape to close, `aria-label`, image alt text; tested with keyboard in Playwright. |
| C9 | Fonts: two families, variable weights, risk of layout shift and blocking. | Self-host via `@fontsource-variable` packages (Latin subset only), `font-display: swap`, preload the two critical files, size-adjusted fallbacks if CLS shows. |
| C10 | Lighthouse 95+ on mobile for four categories with a screenshot-heavy page. | Responsive `width`/`height` on every image, `loading="lazy"` below the fold, first four hero phones eager, JPG only from the supplied set. If a metric misses, Session 9 fixes before closing. |
| C11 | Touch targets 44px and color-never-sole-signal. | Legend items keep text labels; tabs and prompt pills expose `aria-pressed`; station state also changes label weight and icon, not only color. |
| C12 | Bundle growth from dependencies. | Dependencies kept to react, react-dom, fontsource packages. No animation library; CSS and one small hook. |

## D. Hosting and domain

| # | Risk | Resolution |
|---|---|---|
| D1 | Cloudflare settings change over time. | Read the current Cloudflare Workers static assets docs (WebFetch) before writing `wrangler.jsonc` in Session 9 and before dashboard steps in Session 11. |
| D2 | Changing nameservers can break email (MX) if existing records are not copied. | Session 11 has Kishan screenshot or list current Hostinger DNS records and confirms they are mirrored in Cloudflare before nameservers change. |
| D3 | Any paid plan or card on file. | Free plan only; if a screen asks for payment, stop and ask. |
| D4 | The `docs/` handoff says Cloudflare Pages is being replaced by Workers assets. | `wrangler.jsonc` with `assets.directory = ./dist` and `not_found_handling = "404-page"`. |

## E. Process

| # | Risk | Resolution |
|---|---|---|
| E1 | The handoff says "stop for approval after each" stage. | Every session ends with a stop. The next session starts in a new chat via `EXECUTE.md`. |
| E2 | The plan skill's default says the user verifies; the user's global rule says the agent verifies by automation. | Global rule wins. Sessions list automated checks with exact commands. Only real accounts, deployed writes and visual judgment go to Kishan. |
| E3 | Handoff files now share the repo with the app and could be overwritten by the scaffold (Vite and README, .gitignore collide). | Scaffold around them. Session 1 records checksums of `docs/`, `design-reference/`, `public/screens/` first and merges `.gitignore` and `README.md` by hand instead of overwriting. |
| E4 | Handoff `CLAUDE.md` sits in the repo root and says "stop for approval after each" stage and "ask before the first push". | Compatible with this plan: every session stops, and Sessions 10 and 11 ask first. Where it conflicts with the user's global rules, the global rules win. |
