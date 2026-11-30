# Current State

**Plan:** Portfolio build (React, Vite, TypeScript)
**File:** 01-current-state
**Created:** 2026-11-30

---

## Decisions already made with Kishan

| Topic | Decision |
|---|---|
| Project root | One folder only: `/Users/owts/Documents/porfolio/kishan-portfolio/`. It is the git repo root and holds the handoff files, `plans/` and the app together, so opening it in the editor shows everything directly. (Changed from the earlier sibling-folder choice at Kishan's request.) |
| Stack | React + TypeScript + Vite, plain CSS with design tokens as CSS variables, no UI kit, no backend. |
| GitHub | Private repo `kishanhirani/kishan-portfolio`, default branch `main`, remote via SSH alias `github-kishanhirani`. |
| Git identity (repo-local) | `user.name kishanhirani`, `user.email kishanhirani79@gmail.com`. Global identity on this machine is a different person (`hiren-07`) and must never be used here. |
| Hosting | Cloudflare Workers static assets, Hostinger domain via nameservers. Free tier only. |
| Improvements over the Framer-era design | Real scroll-driven SVG route line engine, scroll-spy plus deep links, dark mode. The click-to-enlarge lightbox is already in the handoff. |
| Verification | Agent verifies by automation (Playwright screenshots, Lighthouse, typecheck, build). Global rule overrides the skill's user-verifies default. |

## Machine state (checked 2026-11-30)

- Node v24.4.1, npm 11.4.2, git 2.54.0.
- `gh` CLI is NOT installed. Repo creation needs a scratchpad copy of `gh`, the GitHub web UI, or a token-based API call. Decided in Session 10.
- `wrangler` is NOT installed. Used via `npx` in the scratchpad or devDependency only.
- `~/.ssh/config` has `Host github-kishanhirani` using `~/.ssh/id_ed25519_kishanhirani`. A plain `ssh -T git@github.com` is denied (it uses a different key), so the alias must always be used.
- `/Users/owts/Documents/porfolio/kishan-portfolio/` is not yet a git repo and has no app code. It holds the handoff files and `plans/`. The earlier `kishan-portfolio-site/` folder was removed.
- Open `/Users/owts/Documents/porfolio/kishan-portfolio/` itself as the editor workspace, not its parent `porfolio/`.

## Handoff inventory (source of truth for design and content)

| Path | Contents |
|---|---|
| `kishan-portfolio/CLAUDE.md` | Goals, $0 budget, rules, order of work, definition of done, pre-launch questions. |
| `kishan-portfolio/docs/design.md` | Palette (daylight, ink, cobalt, aqua, magenta, tangerine, green, yellow), type scale, layout, route line spec, 12 sections, screenshot frames. |
| `kishan-portfolio/docs/content.md` | Exact copy for every section. Only these facts may be used. |
| `kishan-portfolio/docs/motion-and-states.md` | Load motion, scroll behaviour, panel sticking (76, 88, 100, 112), reduced motion, states, responsive. |
| `kishan-portfolio/docs/deploy.md` | GitHub, Cloudflare Workers assets, domain, headers. |
| `kishan-portfolio/design-reference/Main.dc.html` | Approved desktop design (43 KB). Uses a template syntax (`{{ }}`, `sc-for`, `DCLogic`); read for values only. Wins over the docs where unclear. |
| `kishan-portfolio/design-reference/{Phone,Tablet,States,Motion}.dc.html` | Responsive, state and motion references. |
| `kishan-portfolio/public/screens/*.jpg` | 16 masked screenshots: `mr-home, mr-platforms, mr-settings, web-checkin, web-heatmap, web-apps, lv-home, lv-order, lv-refer, mm-login, mm-home, mm-services, mm-order, cb-calendar, cb-trends, cb-categories`. Phones are 600x1298 (`mm-home` 600x1237). Browser shots ratio 1284:838. |

## Key facts taken from `Main.dc.html`

- Root uses container queries (`@container`), not media queries, because the design tool embedded it. In the real site these become normal `@media` or container queries on `main`. Breakpoints: tablet below 1100, phone below 600.
- CSS variables per breakpoint: `--rx` (rail x: 48, 28, 14), `--off` (24, 24, 0), `--pl/--pr` (120/120, 80/32, 40/16), `--lw` (12, 12, 8).
- The route line in the mockup is faked: each section has its own `.rail` div plus a small SVG `.jog` that bends 45 degrees, and a `.scrolldot` positioned by JavaScript. The hero has `.startLine` drawn with a CSS `clip-path` animation. The contact `.end:before` draws the final turn using a 1400px tall border hack.
- Panels are `position: sticky` with inline `top` of 76, 88, 100, 112 and `border-radius: 32px 32px 0 0`.
- Fonts are loaded from Google Fonts in the mockup. The real site must self-host Plus Jakarta Sans (600 to 800) and Instrument Sans (400 to 600) only. The mockup also loads Outfit, Sora and Bricolage for font experiments; they are dropped.
- Reduced motion rules exist for ticker and animations only; scroll line and AI walkthrough logic live in `DCLogic` (not reproduced here, to be rewritten).

## Target architecture (to be created)

```
kishan-portfolio/   (repo root)
  CLAUDE.md, README.md, docs/, design-reference/   (handoff, kept)
  index.html, vite.config.ts, tsconfig*.json, eslint.config.js
  wrangler.jsonc
  public/ screens/ (existing 16 jpgs), favicon, og image, robots.txt, sitemap.xml, _headers, 404
  src/
    main.tsx, App.tsx
    styles/ tokens.css, base.css, fonts.css
    data/ content.ts (typed), projects.ts, skills.ts, nav.ts
    components/ Nav, Hero, Numbers, Ticker, ProjectPanel, AlsoMade, AiMcp, Native,
                Experience, Skills, HowIWork, Contact, RouteLine, PhoneFrame,
                BrowserFrame, Lightbox, ThemeToggle
    hooks/ useScrollSpy, useReducedMotion, useRouteGeometry
  plans/ (this plan)
```
