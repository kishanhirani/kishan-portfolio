# Implementation Sessions

**Plan:** Portfolio build (React, Vite, TypeScript)
**File:** 03-implementation-sessions
**Created:** 2026-11-30

---

## Reference

- One session per chat. Work only the earliest session with an unchecked item, and only if none of its items are ticked.
- The agent verifies every item by automation and ticks it only after the check passes. Items needing Kishan (real accounts, deployed writes, visual judgment) are marked **(Kishan)** and come with exact steps.
- Paths are relative to the single repo root `/Users/owts/Documents/porfolio/kishan-portfolio/`. The handoff files (`CLAUDE.md`, `README.md`, `docs/`, `design-reference/`, `public/screens/`) already live there and are never overwritten; the app is scaffolded around them.
- Browser checks use Playwright installed in the session scratchpad (never in the repo), at widths 1440, 810 and 390, screenshots saved to the scratchpad.
- Never write to a deployed server or database. The first push, deploys and DNS changes need explicit confirmation from Kishan.
- Branch rule (added 2026-11-30 at Kishan's request): `main` is production and auto deploys to Cloudflare Pages. From Session 2B onward all work is committed on `dev`. Merging `dev` into `main` happens only when Kishan explicitly approves, never as part of a session by default.
- Deploy target (added 2026-11-30): Cloudflare Pages on the free plan with the domain `kishanhirani.in`. This supersedes the Workers static assets target in `CLAUDE.md`, `docs/deploy.md` and Sessions 9 and 11 wherever they conflict.
- Copy rules: only facts from `docs/content.md`, no em dashes, no emojis, no phone number.

---

## Session 1: Scaffold, tokens, fonts, shell, local git

**Goal:** A running Vite React TypeScript app with design tokens, self-hosted fonts, the 16 screenshots and a first local commit under the correct identity.
**Files changed:**

- `package.json`, `vite.config.ts`, `tsconfig*.json`, `eslint.config.js`, `index.html`
- `.gitignore`, `.gitattributes`
- `src/main.tsx`, `src/App.tsx`, `src/styles/{tokens,base,fonts}.css`

### Changes

1. `git init -b main` in the new folder, then set repo-local `user.name kishanhirani` and `user.email kishanhirani79@gmail.com` before any commit.
2. Scaffold Vite + React + TypeScript (strict). Add ESLint and a `typecheck` script. Keep dependencies to react, react-dom and the two `@fontsource-variable` packages.
3. `.gitignore` per `docs/deploy.md` (`node_modules`, `dist`, `.env*`, `.wrangler`, `.DS_Store`).
4. `tokens.css`: colors (daylight, ink, white, cobalt, aqua, magenta, tangerine, green, yellow), radii (32, 16, pill), type scale for desktop, tablet and phone, layout vars (`--rx`, `--off`, `--pl`, `--pr`, `--lw`) per breakpoint, spacing.
5. `fonts.css`: Plus Jakarta Sans and Instrument Sans, Latin subset, `font-display: swap`.
6. `base.css`: reset, focus ring (3px, 4px offset), `scroll-margin-top`, reduced motion baseline, 1200px content wrapper.
7. Keep the 16 existing JPGs in `public/screens/` exactly as they are (Vite serves `public/` as is).
8. `App.tsx` renders an empty page shell with `<main>` and a visible token swatch placeholder removed before commit.
9. The first commit includes the handoff files, `plans/` and the scaffold, all in this one folder.

### How the agent verifies

- Run `git -C . log -1 --format=%an,%ae` and `git config --local --list`.
- Run `npm run typecheck`, `npm run lint`, `npm run build`.
- Start `npm run dev` on a free port, load it with Playwright, read computed styles and fonts, then stop the server.
- Record `shasum` of `public/screens`, `docs/` and `design-reference/` before scaffolding and compare after.

### Verification

**Git identity**

- [x] Last commit author is `kishanhirani <kishanhirani79@gmail.com>` and no other identity appears in `git log`
- [x] No remote is configured yet (`git remote -v` prints nothing)

**Tooling**

- [x] `npm run typecheck`, `npm run lint` and `npm run build` all exit 0
- [x] `package.json` dependencies contain only react, react-dom and the two fontsource packages (plus dev tooling)

**Tokens and fonts**

- [x] `getComputedStyle(document.body).fontFamily` starts with Instrument Sans and an `h1` computes to Plus Jakarta Sans, both loaded from local files (no request to fonts.googleapis.com or fonts.gstatic.com)
- [x] All nine color tokens exist on `:root` with the exact hex values from `docs/design.md`

**Assets and handoff files**

- [x] `public/screens/` has exactly the 16 expected filenames and nothing else
- [x] `docs/`, `design-reference/` and `public/screens/` are unchanged (same file count and checksums), and the existing `.gitignore`, `CLAUDE.md` and `README.md` were extended or kept, never replaced blindly

---

## Session 2: Typed content, shared components, lightbox

**Goal:** All copy lives in typed data files and the reusable building blocks exist and are tested.
**Files changed:**

- `src/data/{content,projects,skills,nav}.ts`, `src/data/types.ts`
- `src/components/{PhoneFrame,BrowserFrame,Badge,Button,Lightbox,Station}.tsx` and matching CSS modules
- `src/hooks/useReducedMotion.ts`
- `src/data/content.test.ts` (Vitest, dev dependency only)

### Changes

1. Model types: `Project` (id, name, colorToken, textOn, badge, builtFromScratch, lead, bullets or facts, captions, screens), `Skill`, `Experience`, `NavItem`.
2. Fill data verbatim from `docs/content.md` for all twelve sections, including the AI walkthrough table and step states.
3. `PhoneFrame`: 7px ink border (4px small), 34px radius, white outer ring, caption slot, explicit `width`/`height`, `loading` prop.
4. `BrowserFrame`: ink top bar, three dots, pill tabs with `aria-pressed`, 1284:838 screen showing the full image from the top.
5. `Lightbox`: native `<dialog>`, opens from any frame, Escape closes, focus returns to the trigger, arrows optional.
6. `Button` (hover lift 3px, press returns, 3px focus ring) and `Badge`.
7. `useReducedMotion` hook reading `prefers-reduced-motion`.
8. Vitest tests: LVL UP and Calendar Budget never produce "built from scratch"; no em dash or emoji in any data string; email string and role match the doc.
9. Moved to Session 2B: publishing the repo (public, under `kishanhirani`, SSH alias `git@github-kishanhirani:kishanhirani/kishan-portfolio.git`, never the VS Code publish button, which is signed in as `hiren-07`). Kishan asked on 2026-11-30 for `main` to hold only a "Coming soon" skeleton, so nothing was pushed from this session.

### How the agent verifies

- `npm run test`, `npm run typecheck`, `npm run lint`.
- A throwaway demo route (removed before commit) renders each component; Playwright presses Tab, Enter, Escape on the lightbox and checks focus.

### Verification

**`src/data/*`: content**

- [x] Vitest passes: no em dash, no emoji, no phone pattern in any data string
- [x] Vitest passes: `builtFromScratch` is true only for Map Ranking and Mamma Healthcare
- [x] Project facts, captions and badges match `content.md` exactly (spot-checked by test for every project)

**`src/components/Lightbox.tsx`**

- [x] Opens on click, closes on Escape, and focus returns to the opener (Playwright)
- [x] Dialog has an accessible name and the image keeps its alt text

**`PhoneFrame` and `BrowserFrame`**

- [x] Every rendered `img` has numeric `width` and `height` attributes
- [x] Browser tabs expose `aria-pressed` and switching changes the screen `src`

**Moved**

- Public repo creation and push items now live in Session 2B. Session 2's own work is committed locally on `main` as `1b36e4a` and will be carried onto `dev` by Session 2B.

---

## Session 2B: Coming soon skeleton on main, dev branch, Cloudflare Pages settings

**Added:** 2026-11-30, at Kishan's request, before Session 3. Takes over the repo items that were in Session 2.
**Goal:** Public repo `kishanhirani/kishan-portfolio` exists. `main` holds only a buildable, fully static "Coming soon" page with Kishan's name that Cloudflare Pages (free plan) can deploy to `kishanhirani.in`. Everything else lives on `dev`.
**Files changed:**

- On `main` only: `src/App.tsx` (Coming soon page), `.nvmrc`, `package.json` (`engines`), `package-lock.json` (committed)
- On `dev`: all existing work, `.nvmrc` carried over

### Changes

1. Read the current Cloudflare Pages docs first (Vite or React framework preset, build image Node versions, how Pages reads `.nvmrc` or `NODE_VERSION`). Record the exact preset name, build command, output directory and Node version.
2. Create `dev` at the current local `HEAD` (Sessions 1 and 2, commit `1b36e4a`) so no work is lost.
3. Make `main` the skeleton: a page with `<main>`, `<h1>Kishan Hirani</h1>` and "Coming soon", plus title and description metadata, no phone number, no emoji, no em dash. Keep the fonts and tokens only if they stay fully static and self-hosted. `public/screens/` must not be served from the skeleton build, because the client permission questions in `CLAUDE.md` are still open; decide how to keep them out of `dist/` on `main` and make sure a later merge of `dev` cannot silently delete them.
4. Add `.nvmrc` with the pinned Node version (a major version supported by both the Pages build image and Vite 8) and an `engines` field to match. Commit `package-lock.json`.
5. Run a secret and phone-number scan over tracked files.
6. Ask Kishan to confirm the first push, repo name `kishan-portfolio` and **public** visibility. Then publish under `kishanhirani` using the SSH alias. No VS Code publish button. If `gh` is not available (it is not installed on this machine), Kishan creates the empty repo in the GitHub web UI while signed in as `kishanhirani`, and the agent only adds the remote and pushes.
7. Push `main` (skeleton) and `dev`. Reply to Kishan with: repo URL, framework preset, build command, output directory and Node version.
8. From here on, set the working branch to `dev` for every later session. Update Sessions 9, 10 and 11 notes below so they do not repeat repo creation or Workers config.

### How the agent verifies

- From a clean clone of the pushed `main` in the scratchpad: `npm ci && npm run build` exits 0 under the pinned Node version, and `dist/` is static (`index.html` plus assets, no server files).
- Serve `dist/` locally, load it with Playwright, assert the h1 text and "Coming soon", then grep `dist/` for `screens`, phone patterns and secrets.
- `ssh -T git@github-kishanhirani`, `git remote -v`, `git ls-remote origin`, `git log --format=%an,%ae | sort -u`.

### Verification

**Skeleton on `main`**

- [x] A clean clone of `main` runs `npm ci && npm run build` with exit 0 under the Node version in `.nvmrc`
- [x] `dist/index.html` renders an h1 "Kishan Hirani" and the text "Coming soon" (Playwright), with no console errors
- [x] `dist/` has no `screens/` directory, no server runtime files and no phone number or secret pattern
- [x] `.nvmrc` and `package-lock.json` are tracked on `main`

**Branches and remote**

- [x] `dev` contains Sessions 1 and 2 (`1b36e4a` is an ancestor of `dev`) and is the checked-out branch after the session
- [x] `ssh -T git@github-kishanhirani` greets `kishanhirani`, and `origin` uses `github-kishanhirani` with owner `kishanhirani`
- [x] `git ls-remote origin` shows `refs/heads/main` equal to local `main` and `refs/heads/dev` equal to local `dev`, and every commit author is `kishanhirani`
- [x] **(Kishan)** `https://github.com/kishanhirani/kishan-portfolio` opened while signed in as `kishanhirani` shows the repo as Public, and no `hiren-07` repo was created (Kishan confirmed with a screenshot: Public, 2 branches, files present)
- [x] **(Kishan)** The Cloudflare Pages project accepts the reported preset, build command, output directory and Node version and builds `main` successfully (Kishan's screenshot shows "Success" at `kishan-portfolio-1kw.pages.dev`; automated check: HTTP 200, title and description match, asset hashes `index-C22J9sI8.css` and `index-Doasbnol.js` equal the clean-clone build)

### Session notes (2026-11-30)

- Pages settings from the current Cloudflare docs: preset "React (Vite)", build command `npm run build`, output directory `dist`, production branch `main`. Node is read from `.nvmrc` (pinned `22.23.4`, the Pages build image default). The `engines` field is ignored by Pages and kept for local use (`>=22.12.0`, the Vite 8 floor).
- `main` = `dev` at `cd44745` plus one commit (`ca29677`): `src/App.tsx` Coming soon page, `src/App.module.css`, a description meta in `index.html`, and `publicDir: false` in `vite.config.ts` so `public/screens/` is never copied into `dist/`.
- At merge time (Session 10): resolve `src/App.tsx` in favour of `dev`, and remove `publicDir: false` from `vite.config.ts` on purpose only when Kishan has answered the client-permission questions. Never let a merge delete `public/screens/`.
- Kishan set the Pages "Preview branch" option to None on 2026-11-30 (reopened the panel and saw None kept), so pushes to `dev` do not build or publish previews. The Pages project is `kishan-portfolio-1kw.pages.dev`, created through the legacy Pages workflow.
- Done by Kishan and verified by read-only `curl` on 2026-11-30: `kishanhirani.in` is attached as a Pages custom domain and serves the Coming soon build over HTTPS (200). `http` root, `http` www and `https` www all end at `https://kishanhirani.in/` (301 redirects, path and query kept). A test commit on `main` (`0330e26`, an HTML comment in `index.html`) was live on the domain about 40 seconds after the push, so auto deploy from `main` works. SSL/TLS mode is Full and Always Use HTTPS is on. No HSTS or other security headers are set yet; Session 9 adds `public/_headers`. These facts mean Session 11's deploy and domain checks only need a re-run at launch.
- Only the root domain `kishanhirani.in` is attached as a Pages custom domain. The existing proxied `www` CNAME stays and a redirect rule sends `www` to the root.
- A top-level `404.html` makes Pages stop its `index.html` fallback, which does not matter for this single page site; Session 9 should keep that in mind.
- `public/screens/` is part of the public git history on both branches (the repo is public by Kishan's choice). The client-permission questions in `CLAUDE.md` still apply before launch.
- Verified under Node 22.23.4 from a clean clone of GitHub `main`: `npm ci` and `npm run build` exit 0, `dist/` has only `index.html` and `assets/`, h1 and Coming soon render at 1440, 810 and 390 with no console errors, `/screens/mr-home.jpg` returns 404.

---

## Session 3: Navigation and hero

**Goal:** Sticky nav and the hero with fanned phones, matching the design at 1440, 810 and 390.
**Files changed:**

- `src/components/{Nav,Hero}.tsx`, CSS modules
- `src/App.tsx`

### Changes

1. Nav: 76px white sticky bar, name, six-item color legend with `aria-current`, "Email me" mailto button. Tablet shows color bars only (labels visually hidden but present). Phone shows name and button.
2. Hero: left five columns (name 108px, role line in cobalt, lead, location, two buttons), right seven columns four fanned phones with rotation, color pill each, linking to project anchors, hover lift.
3. Load motion: name settles (0.8s), phones drop (start 300ms, 140ms apart). Reduced motion shows final state.
4. Phones sit below the intro on phone width. First four images are eager with fixed dimensions.
5. The route start (terminus dot) is a placeholder static element here; the real line arrives in Session 6.

### How the agent verifies

- Playwright screenshots at 1440, 810, 390 compared side by side with a render of `design-reference/Main.dc.html` (reference only, opened from disk, never edited) and reviewed by the agent; measured values asserted (nav height 76, name font size 108, 104, 58).
- `emulateMedia({ reducedMotion: 'reduce' })` check.

### Verification

**`Nav`**

- [x] Nav is 76px tall, sticky, and contains six legend links with text labels in the DOM at every width
- [x] At 810 only the color dots show visually, at 390 the legend is hidden and the button remains; touch targets are at least 44px

**`Hero`**

- [x] H1 computed font size is 108 at 1440, 104 at 810, 58 at 390
- [x] Four phone links point to `#ranking`, `#lvlup`, `#mamma`, `#budget` and have visible focus rings
- [x] With reduced motion on, phones and name are in their final position immediately

**Fix-forward (2026-11-30, Kishan's request: write full names)**

- [x] Hero pills read "Map Ranking", "LVL UP", "Mamma Healthcare", "Calendar Budget" and stay inside their phone column without overflow at 1440, 810 and 390
- [x] Nav legend labels read "Map Ranking", "LVL UP", "Mamma Healthcare", "Calendar Budget", "AI and MCP", "Native work" and the nav row does not overflow at any width from 320 to 1920
- [x] Fix-forward (Kishan: legend looked uneven and not good, open to a radical change): the legend is redesigned as station dots plus full names. From 1360 each link is one line with equal gaps and aligned dots, and from 1400 the legend is centred on the page; from 680 to 1359 only the dots show, on equal 44px cells, with the name in a hover tooltip and in the DOM; below 680 the legend is hidden; no horizontal overflow at 17 widths from 320 to 1920

### Session notes (2026-11-30)

- Files: new `Nav.tsx`, `Nav.module.css`, `Hero.tsx`, `Hero.module.css`; edited `App.tsx` (wraps the page in `LightboxProvider`, which `PhoneFrame` requires), `tokens.css`, `PhoneFrame.module.css`, `Badge.module.css`, `data/nav.ts`, `data/projects.ts`.
- `tokens.css`: tablet `--pl`/`--pr` changed from 56/40 to 80/32 and phone from 32/16 to 40/16 to match `design-reference/Main.dc.html`, which wins over the docs.
- `PhoneFrame` and `Badge` now read optional CSS variables (`--phone-border`, `--phone-radius`, `--badge-pad`, `--badge-size`, `--badge-wrap`, `--badge-max`) so the hero can use the compact phone sizes without extra props.
- The design reference cannot be opened directly (it needs a design-tool runtime that is not in the repo). The check used a static render of its nav and hero CSS and markup served from the dev origin; 1440 and 810 match within 1 to 3 px for the h1, lead, buttons, phones and terminus dot, and 390 matches except where the pills were intentionally changed.
- The route start is only the terminus dot here, as planned; the line itself arrives in Session 6.
- Nav redesign after Kishan's feedback (the first version had colour bars with labels that wrapped to two lines, which looked ragged): each legend link is now a coloured station dot (14px, 2px ink border, like the route stations) followed by the full name on one line, with equal gaps. The current item gets a light pill background, a bolder label (width is reserved so nothing shifts) and a 1.35x dot. From 1400 the nav is a three column grid so the legend is centred on the page; from 1360 to 1399 it sits between the name and the button. Below 1360 the names do not fit beside the name and button, so only the dots show (44px cells, name in the hover tooltip and the DOM), and below 680 the legend is hidden because even the dots do not fit at 600 to 679 (the reference hid it below 600). This moves the "labels visible" breakpoint from 1100 to 1360, a deliberate deviation from the reference.
- Hero pills now use full names; on phone width they wrap to two lines and are narrowed 14px so neighbouring pills keep a gap.
- Checks run: `npm run typecheck`, `lint`, `test` (36 passed) and `build` all exit 0; a Playwright suite of 80 assertions at 1440, 810 and 390 passed; a nav fit script passed at 18 widths from 320 to 1920 (equal gaps, aligned dots, one line, centring, 44px targets, no overflow); scans for em dashes, emojis and phone-like numbers in `src/` found none.

---

## Session 4: Numbers, ticker, four project panels

**Goal:** The numbers strip, the two tech bands and all four project panels with stacking.
**Files changed:**

- `src/components/{Numbers,Ticker,ProjectPanel}.tsx`, per-project layout variants, CSS modules
- `src/hooks/useStickyTop.ts`

### Changes

1. Numbers: title "The route so far", four stations on a cobalt line, 84px numbers (64 phone), 2x2 on smaller screens.
2. Ticker: two angled bands (ink on white text, yellow with ink text) with opposite directions, 60s loops, pause on hover; reduced motion renders a static wrapped list. Duplicate items are `aria-hidden`.
3. Four panels, each with its own composition: Map Ranking (browser frame with three tabs, three staggered phones, six facts), LVL UP (three phones left, text right), Mamma (title and text on top, four staggered phones), Calendar Budget (text and App Store and Google Play buttons left, three phones right).
4. Panels stick at 76, 88, 100 and 112 and stack; tall panels scroll fully before pinning; no sticking at phone width. Phone width turns screenshot rows into snapping swipe strips (about 72% each).
5. Every screenshot opens the lightbox. Captions as in `content.md`.

### How the agent verifies

- Playwright scroll tests: record each panel's `getBoundingClientRect().top` at several scroll offsets and assert pinning values and un-pinning on phone.
- Screenshots at three widths. Link checks for store URLs (read-only HEAD, no writes).

### Verification

**`Numbers` and `Ticker`**

- [x] Four numbers and labels match `content.md`; 2x2 layout below 1100
- [x] Ticker animation duration is 60s, directions are opposite, hover pauses; reduced motion shows a static list with no duplicates

**`ProjectPanel`**

- [x] Panels pin at 76, 88, 100, 112 px on desktop and are `position: relative` at 390
- [x] A panel taller than the viewport scrolls fully before pinning (asserted with a short viewport)
- [x] Map Ranking tabs switch between `web-checkin`, `web-heatmap`, `web-apps`; default is `web-checkin`
- [x] Calendar Budget store links use the exact URLs from `content.md` and open safely (`rel="noopener"`)
- [x] Phone screenshot rows are horizontal snap strips at 390

**Exception (2026-11-30, Kishan asked to do it in this session, not Session 6: nav like `Kishan Hirani Portfolio The Route Map.html`)**

- [x] Nav legend matches the reference: one continuous 4px ink bar behind 20px colour dots (3px ink border, 3px white ring); the open item is a coloured pill showing its full name (3px ink border, white ring, text white on cobalt and magenta, ink on the rest); every other item is only its dot, with its name in a tooltip on hover and keyboard focus and in the DOM; targets stay 44px; no horizontal overflow at any width from 320 to 1920 with any item open
- [x] The open pill follows the page: with a minimal `useScrollSpy` (IntersectionObserver), scrolling to each panel sets `aria-current` on exactly one legend link and its pill opens; above the first panel none is open

### Session notes (2026-11-30)

- New files: `Numbers`, `Ticker`, `ProjectPanel` (shell plus shared `ProjectIntro`, `FactList`, `FactGrid`, `ShotRow`, `PanelCell`), `ProjectPanels`, four variants in `src/components/panels/` (`MapRankingPanel`, `LvlUpPanel`, `MammaPanel`, `BudgetPanel`), `hooks/useStickyTop.ts`, `hooks/useScrollSpy.ts`. Edited: `App.tsx`, `Badge.tsx` (accepts `white` and `ink`), `BrowserFrame.module.css` (tab focus rule made more specific so the white ring wins inside panels), `data/projects.ts` (`projectById`), `data/types.ts` and `data/nav.ts` (`textOn` per nav item), `Nav.tsx`, `Nav.module.css`.
- Pinning: `useStickyTop` sets a `--pin-top` custom property to `min(N, innerHeight - panelHeight)` (updated by `ResizeObserver` and on resize); CSS reads `top: var(--pin-top, 76px)` and the phone media query switches the panel to `position: relative; top: auto`, so no `!important` is needed.
- Measured panel heights at 1440: Map Ranking 2309, LVL UP 780, Mamma 1197, Calendar Budget 780. Map Ranking is taller than any real viewport, so it scrolls fully and pins with its bottom at the viewport edge, as the reference script does. The fourth panel is the last child of the sticky parent, so it has no sticky range; its computed `top` is 112 and it simply scrolls in over the stack (same as the reference).
- Title sizes use `vw` clamps instead of the reference's `cqw`, which avoids a layout container; values match at 1440.
- LVL UP and Calendar Budget put the text first in the DOM and place the columns with grid, so reading order is heading first at every width (the reference puts the LVL UP screenshots first in the DOM).
- The route rails and station dots on the panels are not drawn here; Session 6 owns the route line. The Numbers dots on the horizontal cobalt line are done.
- Ticker duplicates are only rendered when reduced motion is off, so the reduced-motion list is a real static list of 17 items per band.
- Nav exception (Kishan, from the reference file): one 4px ink bar behind 20px dots, the open item is a coloured pill with its full name, other items show their name in an ink tooltip on hover and keyboard focus. The old "labels from 1360" tiers are gone. The legend is hidden below 720px (it overflowed at 680 and 700 with Mamma Healthcare open); the Session 3 rule that hid it below 680 is replaced.
- Checks run: `npm run typecheck`, `lint`, `test` (36 passed) and `build` exit 0; Playwright suite of 48 assertions (numbers at 3 widths, ticker, pinning, short viewport, phone strips, tabs, store links, copy, lightbox, no horizontal scroll at 1440, 810, 390, 320); nav suite of 34 assertions (structure, AA contrast of all six pills, fit at 27 widths with each item open, 44px targets, hover and focus tooltip, scroll-spy, reduced motion); both store URLs return 200 to read-only `curl -I`; scans found no em dashes or emojis in `src/`.
- Not done here, moved to Session 5 item 9: the richer Map Ranking showcases (Reviews, Widgets, Project gallery). The raw captures in `design-reference/` must be cropped and masked first and must never be committed.

---

## Session 5: Remaining sections and contact

**Goal:** Also made, AI and MCP, Native, Experience, Skills, How I work and Contact complete.
**Files changed:**

- `src/components/{AlsoMade,AiMcp,Native,Experience,Skills,HowIWork,Contact}.tsx`, CSS modules
- `src/hooks/useWalkthrough.ts`

### Changes

1. Also made: two dashed outline boxes (E-Signatory, Jewellery Workshop).
2. AI and MCP: facts left; three prompt pills (`aria-pressed`) and a four-station walkthrough lighting 600ms apart then showing the reply. First prompt starts completed. Label "Illustrative walkthrough, not a live connection." Step states Waiting, Working, Done; text "Working on it…" while running. Reduced motion completes at once.
3. Native: exploded view with three slabs (JavaScript white, iOS ink, Android daylight), hard ink shadows, stepped right, vertical connectors.
4. Experience: horizontal timeline, vertical on phone.
5. Skills: map legend rows with a color line, group name and outlined chips; no percentage bars.
6. How I work: three white cards with thick colored top edges (cobalt, magenta, green).
7. Contact: ink background, huge "Next stop: your product", large white pill email button, small location line.
8. Added 2026-11-30 at Kishan's request: more ways to get in touch, shown as a row of contact links under the email button, with copy typed in `src/data/content.ts`:
   - GitHub: `https://github.com/kishanhirani`, opens in a new tab with `rel="noopener noreferrer"`.
   - LinkedIn: `https://www.linkedin.com/in/kishan-hirani-8a9b78334` (given by Kishan on 2026-11-30), opens in a new tab with `rel="noopener noreferrer"`.
   - Discord: dropped on 2026-11-30. A profile link needs a numeric user ID, which Kishan chose not to supply, so Discord is not shown anywhere on the page.
   - WhatsApp: a `wa.me` link needs the phone number in the page, which `CLAUDE.md` originally forbade. Kishan approved relaxing the rule for this one link on 2026-11-30 (the rule existed to protect client data, his own details are fine) and gave the number in chat. The only allowed pattern is `https://wa.me/919408088399`; `CLAUDE.md`, `docs/content.md` and `CHANGES.md` record it.
   - Every link has a visible text label (colour is never the only signal), a 44px target, a visible focus ring and an accessible name. The `docs/content.md` rule "only facts from content.md" is relaxed for these handles because Kishan supplied them directly. Add them to `docs/content.md` in the same session so the doc stays the source of truth.
   - Update the phone-number test in `src/data/content.test.ts` so it allows exactly the one approved WhatsApp pattern and nothing else (if approved).
9. Added 2026-11-30 at Kishan's request (conflict intake from Session 4's chat): richer Map Ranking dashboard showcases. Kishan added raw captures to `design-reference/` (`Screenshot 2026-11-30 at 4.04.33 PM.png` Reviews page, `... 4.06.55 PM.png` Widgets list, `... 4.07.03 PM.png` Project gallery widget editor; `... 4.00.01 PM.png` is only the nav reference). Add them as new tabs in the existing Map Ranking `BrowserFrame` (after "CRM apps"): "Reviews", "Widgets", "Project gallery". Rules:
   - The raw PNGs are never committed or served. They hold browser chrome (tab bar, bookmarks, a `stagedashboard` URL, a screenshot notification popover), an account email, real reviewer names and review text, the agency name and street address, and personal photos in the gallery. Make cropped and masked copies (dashboard area only, no browser chrome, no email, reviewer names and avatars blurred or replaced, gallery photos replaced by neutral placeholders or removed) as JPGs in `public/screens/` (`web-reviews.jpg`, `web-widgets.jpg`, `web-gallery.jpg`) with the same width and height attributes pattern as the other web screens. Keep the raw files untracked and out of `git add` (`design-reference/Screenshot*.png` and the `Kishan Hirani Portfolio The Route Map.html` export were already added to `.gitignore` on 2026-11-30).
   - Tab names and alt text are typed in `src/data/projects.ts` and `docs/content.md` in the same session. Alt text describes the screen only: no personal names, no email, no invented numbers or ratings in the copy.
   - The Map Ranking panel keeps `web-checkin` as the default tab and the screen keeps the 1284:838 frame, showing the whole image from the top; the tab bar must still fit without horizontal scroll at 390 (wrap or scroll within the bar).
   - Client permission for the agency name, address and review content is added to the Session 11 pre-launch questions.

### How the agent verifies

- Playwright interaction tests for the walkthrough timing (step states at 0, 600, 1200 ms, reply after the last step) and reduced motion.
- Text-equality checks against `content.md`; grep for em dashes and emojis in `src/`.

### Verification

**`AiMcp`**

- [x] Clicking each prompt runs four steps 600ms apart, then shows the matching reply from `content.md`
- [x] The disclaimer text is visible and exact
- [x] Reduced motion shows all steps Done and the reply immediately

**`Native`, `Experience`, `Skills`, `HowIWork`**

- [x] Copy matches `content.md`; no percentage bars exist; Skills groups use cobalt, green, magenta, tangerine
- [x] Experience is a horizontal timeline at 1440 and vertical at 390

**`Contact`**

- [x] Button href is `mailto:kishanhirani79@gmail.com`, and the location line is exact
- [x] The page contains no phone number, except the single WhatsApp `wa.me` link if Kishan approved it (checked by a scan that allows exactly that one pattern); if he declined, the scan finds none
- [x] **(Kishan)** Decides whether the no-phone-number rule may be relaxed for one WhatsApp link; the answer is written to `CHANGES.md`
- [x] GitHub link `href` equals `https://github.com/kishanhirani`, has `target="_blank"` and `rel="noopener noreferrer"`, and a read-only HEAD request returns 200
- [x] LinkedIn link `href` equals `https://www.linkedin.com/in/kishan-hirani-8a9b78334`, has `target="_blank"` and `rel="noopener noreferrer"` (LinkedIn blocks bots, so a HEAD check is not used)
- [x] **(Kishan)** Opens the LinkedIn link from the deployed or local page and confirms it lands on his own profile (Kishan confirmed in chat, 2026-11-30)

**Map Ranking showcases (added 2026-11-30)**

- [x] No file named `Screenshot*.png` is tracked by git or present in `dist/`, and `public/screens/` contains the three new cropped JPGs besides the original 16 (19 files)
- [x] Each new JPG is checked by eye in a screenshot and by OCR or pixel review: no browser chrome, no email address, no reviewer names or personal photos; the agency name and street address are only kept if Kishan approves in Session 11 (otherwise masked)
- [x] Map Ranking browser frame has six tabs in order New check-in, Rank heatmap, CRM apps, Reviews, Widgets, Project gallery; clicking each switches the `src`, the default is still `web-checkin`, every `img` has numeric width and height, and the tab bar causes no horizontal scroll at 1440, 810, 390 and 320
- [x] Discord is removed (Kishan, 2026-11-30): the words Discord and the handle `nemetonxd` appear nowhere in `src/`, `docs/`, the rendered page or `dist/`, and the contact row holds exactly GitHub, LinkedIn and WhatsApp
- [x] Every contact link has a visible text label, a height of at least 44px and a visible focus ring, and the row wraps without horizontal scroll at 1440, 810, 390 and 320
- [x] Fix-forward (Kishan: wants proper platform icons on the contact links): GitHub, LinkedIn and WhatsApp each show their official brand glyph as an inline `aria-hidden` SVG beside the text label (taken from the Simple Icons set, path data typed in `src/data/contactIcons.ts`, drawn in `currentColor`), the label stays visible, the accessible name is unchanged, and the row still wraps without horizontal scroll at 1440, 810, 390 and 320
- [x] Fix-forward: the contact row and the email button fit without overflow, mid-word breaks or horizontal page scroll at 320 and 390, and every contact control keeps a visible focus ring when reached with Tab

### Session notes (2026-11-30)

- New files: `Section` (shared shell and title), `AlsoMade`, `AiMcp`, `Native`, `Experience`, `Skills`, `HowIWork`, `Contact`, `ContactLinks`, `ContactIcon` (each with a CSS module), `hooks/useWalkthrough.ts` (600ms steps with a single interval, reduced motion completes at once), `data/contactIcons.ts` (Simple Icons path data, CC0; LinkedIn taken from v13.21.0 because current releases dropped it). Edited: `App.tsx`, `data/{types,content,projects,content.test}.ts`, `BrowserFrame.module.css`, `docs/content.md`, `CLAUDE.md` (phone rule), new `CHANGES.md`.
- WhatsApp: Kishan approved the one `wa.me` link (the phone rule existed to protect client data). The only allowed pattern is `https://wa.me/919408088399`; a Vitest test and a scan of the rendered page and `dist/` enforce it. The number occurs once in the JS bundle and nowhere else.
- Discord: first built as a handle plus Copy button, then dropped at Kishan's request (a profile link needs a numeric user ID he chose not to supply). Removed from code, docs, tests and the plan; scans find no trace.
- Copy fix from Kishan: client meetings are twice a week, not fortnightly (`content.md` and `content.ts`).
- Map Ranking showcases: the three raw captures were cropped and masked in the scratchpad (reviewer avatar, name and review text blurred, screenshot popover and chat bubble removed, personal photos replaced by neutral placeholders) and saved as `web-reviews.jpg`, `web-widgets.jpg`, `web-gallery.jpg` (60 to 106 KB). Raw PNGs stay git-ignored. The agency name and address stay visible, as in the three existing web screens, pending Session 11; Session 6 replaces all screenshots anyway. OCR (macOS Vision) found no reviewer name, email, account name or browser text.
- Checks run: typecheck, lint, 38 Vitest tests, build; Playwright suite of 86 assertions (walkthrough timing at 150, 750, 1350, 1950 and 2700 ms for all three prompts, reduced motion, copy equality with `content.md`, skills colours, no percentage bars, horizontal and vertical timeline, contact links, icons, focus rings, 44px targets, phone scan of DOM and `dist/`, six tabs at 1440, 810, 390 and 320, no horizontal scroll); GitHub returns 200 to a read-only HEAD request; screenshots reviewed at 1440, 810 and 390 plus 320 close-ups of the contact row (two layout flaws at 320 found and fixed).
- Moved to Session 6 (conflict intake, new scope): polish of every screenshot with made-up demo data (change 7), a seventh Platforms tab (change 8), iPhone-style phone frames (change 9), About and Contact shortcuts in the nav and hero (change 10).
- Kishan confirmed on 2026-11-30 that the LinkedIn link lands on his own profile. Session 5 is fully ticked.

---

## Session 6: Route line engine, scroll dot, scroll-spy, deep links

**Goal:** One continuous SVG route line replaces the placeholder rails, with scroll-spy and shareable hash links.
**Files changed:**

- `src/components/RouteLine.tsx`, `src/hooks/{useRouteGeometry,useScrollSpy}.ts`
- Section components (station anchors), `src/styles/route.css`
- `public/screens/*.jpg`, `src/data/projects.ts`, `docs/content.md` (screenshot polish, change 7)

### Changes

0. Note (2026-11-30): a minimal `src/hooks/useScrollSpy.ts` (IntersectionObserver on a mid-screen line, latest section wins) already exists from Session 4's nav exception and drives the nav pill. This session extends it (hash updates with `history.replaceState`, direct hash landing) instead of creating it.
1. Measure each section's station position and the section boundaries with `ResizeObserver`, re-measure on font load and resize.
2. Build one SVG path: terminus dot at the hero right, runs left, rounds the corner, goes down the left rail, bends 45 degrees (24px shift, straight on phone) at each section, changes color per section, turns right into the contact button. Casing is a white stroke 5px wider than the line (3px phone); width 12px (8 phone).
3. Draw with scroll using `stroke-dashoffset`; initial page-load draw (1.1s) for the start line; reduced motion shows the line fully drawn.
4. Scroll dot sits at mid-screen on the line; station dots are 34px white circles with a 7px ink border and a 1s pulse on hover.
5. Scroll-spy (`IntersectionObserver`) sets `aria-current` on the matching legend item and updates the hash without scroll jumps (`history.replaceState`). Landing on `/#budget` scrolls to the right place.
6. Fallback: if measurement throws, render static colored segments so nothing looks broken.
7. Added 2026-11-30 at Kishan's request (conflict intake from Session 5's chat): improve every screenshot on the page. Kishan finds the current ones, across all the apps, not flattering (test data such as "Test user", "23, Check, Check" and transactions named "10" and "231", plain or empty states, uneven framing). He allows made-up demo content and platform screenshots. Rules:
   - Replace the weak screens with polished ones for all four projects, the three Map Ranking showcase tabs from Session 5 included, as JPGs in `public/screens/` (same `id`-based filenames or new ones listed in `projects.ts`). Build them as clean demo screens from the real app layouts with believable made-up sample data, or re-capture from a local or demo build seeded with clean data. Keep each frame's aspect ratio, `width` and `height` attributes, and alt text accurate to what is shown.
   - Demo data is clearly generic: no real client, business, person or address names, no email, no reviewer names or photos, no real phone numbers. It is a demo of the product and must not be presented as a real result. No new numbers, ratings, rankings or revenue claims appear in the page copy because of it, so `docs/content.md` still holds every fact. If a screen shows figures, they are plausible but obviously sample (for example a sample business such as "Sample Plumbing Co").
   - Platform screenshots (for example how a published post or review reply looks on Google Business Profile, Facebook or Instagram) may be added to the Map Ranking panel, built as neutral recreations or captured from Kishan's own demo accounts. Third-party logos and trademarks are kept to plain text names unless Kishan approves otherwise. Any new image is added to the Map Ranking tabs or shot rows without breaking the 1284:838 frame rule or the 390px layout.
   - Raw or unmasked captures are never committed (the repo rule in `CLAUDE.md` still applies). Only finished JPGs in `public/screens/` are tracked, each compressed to a sensible size (target 150 KB or less for phone screens, 300 KB or less for web screens) so the Lighthouse budget in Session 9 holds.
   - The Session 11 client-permission questions are updated: with generic demo data the agency name and street address no longer appear, so those questions are replaced by one question about describing each project publicly.
8. **Must-have** (Kishan, 2026-11-30: "I need this screenshot there at all costs"). Added at Kishan's request (conflict intake from Session 5's chat): a seventh Map Ranking web tab, "Platforms", showing the Platform Integrations settings page (cards for Website Widget, Google Business Profile, Facebook, Instagram, YouTube and TikTok with connected and reconnect states). The correct capture is now on disk: `Screenshot 2026-11-30 at 4.41.27 PM.png` (1920x1080, Platform Integrations page, six platform cards) at the repo root. The file name contains a narrow no-break space before `PM`, so match it with a glob. It is untracked but not git-ignored (only `design-reference/Screenshot*.png` is), so it must never be committed: this session first moves it into `design-reference/` and adds a root-level `Screenshot*.png` rule to `.gitignore`. Crop to the dashboard area (about x 252 to 1500 and y 143 to 890, no browser chrome, no sidebar, no footer links). The tab ships from this real capture after masking the account data listed below. Rules:
   - Same treatment as every other web screen: cropped to the dashboard area, JPG in `public/screens/` (`web-platforms.jpg`) with numeric `width` and `height`, tab and alt text typed in `src/data/projects.ts` and `docs/content.md` (tab order after "Project gallery").
   - The capture shows real-looking account data (a person's name and Instagram handle, a YouTube channel named "test acc", a Facebook page name with a `SESSION_INVALIDATED` error, the agency address). Replace all of it with generic sample data, and show every card in a healthy "Connected" state except at most one neutral "Connect" card, so the page reads as a working integration list, not an error state. Third-party logos follow change 7's rule (plain text names unless Kishan approves the real logos, which he is asked in the verification item below).
9. Added 2026-11-30 at Kishan's request (conflict intake from Session 5's chat): quick access to contact and about from the top of the page, so a visitor does not have to scroll to the end. Rules:

- Amendment (Kishan, 2026-11-30, during Session 6): both "Email me" buttons, the nav one and the first hero one, are renamed "Contact me" and link to `#contact` (the section with the email button and the social links) instead of opening `mailto:`. The mailto link stays in the Contact section's email button. The separate plain "Contact" text link in the nav is dropped because the "Contact me" button now does that job. Copy changes in `src/data/content.ts`, `docs/content.md` and `docs/design.md`, and the matching Vitest check.
- Nav: add one plain text link, "About" (to the Experience section, which gets an `id`), beside the "Contact me" button. It shows at 1100px and wider; below that they collapse into the existing layout so the nav row never overflows at any width from 320 to 1920, and every target is at least 44px. The six legend pills and their scroll-spy behaviour from Session 4 are unchanged.
- Hero: under the two buttons, add a compact row of icon links (GitHub, LinkedIn, WhatsApp) that reuses `contactLinks` and the icon set from Session 5, so there is one source of truth. Each has a visible or accessible text name, a 44px target and a focus ring;
- Hero stays calm: the row is small and sits below the buttons, no colour field, and the hero still reads "builds whole products, then email him" within 10 seconds.

9. Added 2026-11-30 at Kishan's request (conflict intake from Session 5's chat): make every phone mockup look like an iPhone. Applies to `PhoneFrame` everywhere it is used (hero fan, the four project panels, lightbox preview if it shows the frame). Rules:
   - Replace the heavy 7px ink border with a modern iPhone look: slim black bezel (about 3 to 4% of the width), large corner radius (about 15% of the width), a Dynamic Island pill at the top centre, subtle side buttons (silent switch and volume on the left, power on the right) drawn with CSS, and a thin home indicator bar near the bottom edge. The existing white outer ring and the 4px small-hero variant keep working.
   - The screenshots already contain a status bar and their own bottom navigation, so the Dynamic Island must overlay the status bar area without hiding real content: check each of the 13 phone screens at 1440, 810 and 390, and crop or shift a screen by a few pixels only if the island covers visible UI.
   - Decorative parts are `aria-hidden`, add no extra tab stops, do not change the image `width` and `height` attributes, cause no layout shift and no horizontal scroll, and stay readable with reduced motion on. The phone width and the hero fan rotation stay as built.

### How the agent verifies

- Playwright at 1440, 810, 390: screenshots at the top, each station and the footer; geometry asserts that the path's x positions equal 48, 28, 14 and that color changes land inside each section's bounds.
- Navigate directly to each hash and assert the active legend item and scroll position.
- Performance trace: no layout reads in the scroll handler (checked by reading the code and by a long task count).

### Verification

**`RouteLine`**

- [x] One SVG path exists and its x offsets are 48, 28 and 14 at the three widths
- [x] Line color at each station equals its section color token
- [x] Reduced motion shows the line complete and the scroll dot static
- [x] The line ends at the contact button on every width

**`useScrollSpy`**

- [x] Scrolling to each project sets `aria-current` on exactly one legend item matching it
- [x] Opening `/#mamma` directly lands on the Mamma panel with correct offset below the nav

**Screenshot polish (added 2026-11-30)**

- [x] Every screen referenced in `projects.ts` and `heroPhones` resolves to an existing JPG in `public/screens/`, every `img` keeps numeric `width` and `height` matching the file's real pixel size (read with an image tool), and no file in `public/` or `dist/` is a raw capture (`Screenshot*.png` count is 0)
- [x] OCR over every JPG finds none of the known test strings (`Test user`, `Check, Check`, the transaction names `10` and `231`), no `@` email pattern, no phone pattern, and no real client person name (business names and public business addresses are left as they are, per Kishan on 2026-11-30)
- [x] File sizes are at most 150 KB per phone screen and 300 KB per web screen, and `npm run build` output shows `dist/screens/` within that budget
- [x] Map Ranking, LVL UP, Mamma Healthcare and Calendar Budget panels each render at 1440, 810 and 390 with every screenshot loaded (no broken `img`, `naturalWidth` above 0), no layout shift when images load, and no horizontal scroll
- [x] The Platforms tab has accurate alt text and the Map Ranking tab bar still fits at 1440, 810, 390 and 320 (the real platform logos stay in the capture as the product shows them; Kishan confirms in the logo item below)
- [x] Session 11's pre-launch questions in this file are updated to match the new demo data (agency and address questions replaced)
- [x] `git status` shows no `Screenshot*.png` at the repo root, `.gitignore` covers root-level `Screenshot*.png`, and `git ls-files` lists none
- [x] Map Ranking frame has seven tabs in order New check-in, Platforms, Rank heatmap, CRM apps, Reviews, Widgets, Project gallery (Kishan, 2026-11-30: Platforms and the MCP Connectors screen are the most important, so they sit 2nd and 3rd; Platforms is 2nd now, Connectors takes 3rd in Session 6B); clicking Platforms switches `src` to `/screens/web-platforms.jpg`, the default is still `web-checkin`, width and height are numeric and match the file, and the tab bar causes no horizontal scroll at 1440, 810, 390 and 320
- [x] OCR over `web-platforms.jpg` finds none of the captured real strings (the person's name and handle, `test acc`, the Facebook page name, `SESSION_INVALIDATED`; the public business address stays, per Kishan on 2026-11-30); the file is at most 300 KB
- [x] **(Kishan)** Says whether real platform logos (Google, Facebook, Instagram, YouTube, TikTok) may appear in the Platforms screen, or keeps text names only; the answer is written to `CHANGES.md` (Kishan, 2026-11-30: keep the real logos as they are; recorded in `CHANGES.md`, and the same answer applies to the Connectors capture in Session 6B)

**iPhone frames (added 2026-11-30)**

- [x] Every `PhoneFrame` on the page renders an `aria-hidden` Dynamic Island element and a home indicator element, the frame's computed `border-radius` is at least 12% of its width, and the border width is at most 5px at 1440, 810 and 390 (Playwright over all frames in the hero and the four panels)
- [x] The count of `PhoneFrame` instances with the island equals the count of phone frames on the page (no old-style frame is left), and no extra element is focusable inside a frame (tab order unchanged)
- [x] Screenshots of each of the 13 phone screens at 1440 and 390 show the island not covering visible UI (pixel check on the island's box against the screenshot's top status bar area, plus a visual check), and no image `width` or `height` attribute changed
- [x] No horizontal scroll and no layout shift (CLS 0.02 or lower) at 1440, 810, 390 and 320 after the change, and the hero fan keeps its rotation and pill links
- [x] Fix found while verifying (agent): the "Contact me" button is wider than the old "Email me", so with the Mamma pill open the nav overflowed by 16px at 720px; the legend now hides below 770px instead of 720px (nav fit re-run at 27 widths with every item open)
- [x] Fix found while verifying (agent): `html` had `scroll-padding-top` and every `[id]` had `scroll-margin-top`, so in-page links landed 152px below the top instead of 76px; the duplicate `scroll-padding-top` is removed, and the phone side buttons no longer add a 1px horizontal scroll at 598 to 599px (hero clips horizontal overflow)
- [x] Fix-forward (Kishan, 2026-11-30: the white outlines on the phones and their side buttons look hideous): the frame has no white outline ring and no white highlight, the side buttons and Dynamic Island are plain solid black with no outline, and the frame gets a soft drop shadow so it pops off the panel (computed `box-shadow` of every frame contains no white colour and includes a blurred offset shadow; the side buttons have `box-shadow: none`; the bezel computes to near black)
- [x] **(Kishan)** Looks at the phones at desktop and phone width and confirms they read as iPhones, or lists changes (changes are added to this session as new items)

**Nav and hero shortcuts (added 2026-11-30)**

- [x] The nav contains "About" linking to the Experience section's id and a "Contact me" button linking to `#contact` (no `mailto:` in the nav); clicking each scrolls the target below the sticky nav, and "About" is hidden or collapsed below 1100 without breaking the layout; the button stays visible at every width
- [x] The hero's first button reads "Contact me" and links to `#contact`, no "Email me" text remains in the nav or hero, the only `mailto:` link on the page is the Contact section's email button, and the Contact section still holds the email, GitHub, LinkedIn and WhatsApp links
- [x] The nav row has no horizontal overflow at any width from 320 to 1920 and every nav target is at least 44px tall; the six legend links still set `aria-current` correctly while scrolling
- [x] The hero shows three icon links built from the same `contactLinks` data as the contact section (no duplicated URLs in the code), each at least 44px with a visible focus ring, and the hero has no horizontal scroll at 1440, 810, 390 and 320
- [x] **(Kishan)** Looks at the before and after screenshots for each project and confirms they now look flattering, or lists changes (changes are added to this session as new items)

### Session notes (2026-11-30)

- New: `src/lib/{route,layout}.ts` (pure geometry and sticky-safe layout helpers, unit tested in `route.test.ts`), `src/hooks/useRouteGeometry.ts`, `src/components/{RouteLine,HeroLinks}.tsx` with CSS, `src/styles/route.css`, `public/screens/web-platforms.jpg`. Edited: `App`, `Section` (every section carries `data-station`), `Numbers`, `ProjectPanel`, `Hero`, `Nav`, `PhoneFrame`, `useScrollSpy`, `base.css`, `projects.ts`, `content.ts`, docs, tests, 11 screenshots.
- Route line: one SVG path in an overlay layer (z-index 10, below the nav) with the colour changing through a hard-stop vertical gradient, a second wider white path for the casing (dropped on the Contact section), and 11 station dots. Drawing is `stroke-dashoffset` driven by one rAF loop that reads only `scrollY`; the intro draw is 1.1s; the last viewport of scroll is remapped slightly so the line always reaches the Contact button. Sticky panels are measured from their siblings, not from their stuck position. If measurement throws, `html[data-route=fallback]` draws plain coloured segments with CSS. Reduced motion removes the dash and the scroll dot.
- Deep links: `useScrollSpy` now lands `/#id` itself (sticky panels land at their pin top, others 76px below the top) and keeps the hash in sync with `replaceState`.
- Screenshots: no app builds were available to recapture, so the existing captures were edited in place with a scratchpad tool (OCR box finder, repaint, redraw): sample names and sample address replace the test data in 7 phone and 6 web screens, the Integrations background was blurred, the LVL UP order screen got sample counts and enabled buttons. Kishan said business names and public addresses need no masking, so those were left alone from then on. `web-platforms.jpg` is the real capture cropped to the dashboard area with the person's name, `test acc` and the error code replaced.
- Kishan's changes during the session: Contact me buttons, black phones without outlines, Platforms as the second tab. The Connectors capture and the store links were queued in Session 6B.
- Found and fixed while verifying: doubled scroll offset (`scroll-padding-top`), 1px horizontal scroll at 598 to 599px from a phone side button, nav overflow at 720px with the wider Contact me button (legend now hides below 770px).
- Checks run (all pass): typecheck, lint, 47 Vitest tests, build (`dist/screens` 20 files, 2.2 MB, no `Screenshot*.png`); Playwright route suite (34 assertions: geometry, pixel colour at every station at 1440, 810 and 390, line end, dash drawing, reduced motion, hover pulse, fallback); spy suite (19: legend clicks, hash, direct landing on 5 ids at 3 widths); the Session 6 suite (73: files and OCR over 20 JPGs, image loading and sizes at 4 widths, tab bar, 17 phone frames, CLS, hero fan, nav at 23 widths, contact shortcuts, hero icon links); island pixel check (13); outline check (3); the earlier Session 4 suite (48) and nav suite (33 of 34, the last one was the test still expecting a mailto link in the nav).

---

## Session 6B: Connectors tab and store links

**Added:** 2026-11-30, at Kishan's request. Runs after Session 6 and before Session 7.
**Scope change (Kishan, 2026-11-30):** the whimsical artsy pointer trail that this session first planned is dropped entirely, with all of its items. No pointer effect is built.
**Goal:** Add the Connectors screen as the third Map Ranking web tab, and give every app its store links.
**Files changed:**

- Connectors tab (change 1): `public/screens/web-connectors.jpg`, `src/data/projects.ts`, `docs/content.md`, `.gitignore` (only if the Session 6 rule is missing)
- Store links (change 2): `src/data/{types,projects}.ts`, `docs/content.md`, `src/components/ProjectPanel.tsx`, a new `src/components/StoreButtons.tsx`, `src/components/panels/BudgetPanel.tsx`, `src/data/content.test.ts`

### Changes

1. **Must-have** (Kishan, 2026-11-30, conflict intake from Session 6's chat, after Session 6 had started): an eighth Map Ranking web tab, "Connectors", placed third (right after "Platforms", which is second; Kishan, 2026-11-30: these two are the most important tabs), showing the Connectors page of the dashboard (connector URL box, Chat apps row with Claude, ChatGPT and Gemini, Agents row). The capture is on disk at the repo root as `Screenshot 2026-11-30 at 4.49.38 PM.png` (1920x1080; the name has a narrow no-break space before `PM`, so match it with a glob). It is untracked and must never be committed; Session 6 adds the root-level `Screenshot*.png` rule to `.gitignore` and moves the `4.41.27 PM` capture, and this session moves this one into `design-reference/` the same way. The tab ships from this real capture after cropping and masking. Rules:
   - Crop to the dashboard content area only (about x 252 to 1500 and y 143 to 700, no browser chrome, bookmarks bar, tab strip, address bar or dock, and no left sidebar, which shows an account name and an account email). Save as `public/screens/web-connectors.jpg` (300 KB or less) with numeric `width` and `height`.
   - Replace the connector URL (it names a staging host) with a generic sample such as `https://example.com/mcp`, and replace the "Muse" agent card with a neutral sample name or remove it, so the screen shows no real staging host, account or private name. The "Test Account" name and the account email in the sidebar must not appear.
   - Third-party logos (Claude, ChatGPT, Gemini) stay as the product shows them: Kishan approved the real logos in Session 6's logo question (recorded in `CHANGES.md`) and the same answer applies here. The private "Muse" agent icon is replaced with a neutral sample icon.
   - Tab name and alt text typed in `src/data/projects.ts` and `docs/content.md` (alt describes the screen only, no invented numbers). The default tab stays `web-checkin`, the frame keeps its 1284:838 ratio, and the tab bar must still fit without horizontal scroll at 1440, 810, 390 and 320 (wrap or scroll inside the bar).
   - This tab supports the AI and MCP story, so the copy next to it makes no new claim: `docs/content.md` already holds every fact.

2. Added 2026-11-30 at Kishan's request (conflict intake from Session 6's chat): every app gets its App Store and Google Play links, like Calendar Budget already has, and Map Ranking also links to its web dashboard. Kishan says all the apps live in the local workspace folders (`/Users/owts/workspace`, for example `Map-Ranking/map-ranking-mobile`, the LvlUp and Mamma folders), so the identifiers come from there and nothing is guessed. Rules:
   - Find each app's iOS bundle identifier or App Store numeric id and its Android package name by reading the app config in the workspace (`app.json`, `app.config.*`, `android/app/build.gradle`, `ios/*.xcodeproj`, `Info.plist`), read-only. Build the links as `https://apps.apple.com/app/id<numeric id>` and `https://play.google.com/store/apps/details?id=<package>`. If only a bundle id is known, look up the numeric id from the public App Store listing and confirm the title matches the app; never invent an id.
   - Projects: LVL UP, Mamma Healthcare and Map Ranking (mobile) get `storeLinks` in `src/data/projects.ts` (Calendar Budget already has them). An app that has no live listing on one store shows only the link that exists, and the gap is reported to Kishan instead of showing a dead link.
   - Map Ranking also gets a "Open the web dashboard" link to `https://dashboard.mapranking.com` (Kishan supplied it), shown as a button in the same row, `target="_blank"` with `rel="noopener"`.
   - The buttons reuse the Calendar Budget store button style, have visible text, 44px targets and a focus ring, and sit in each panel without breaking the 1440, 810 and 390 layouts. The URLs are typed once in `src/data/projects.ts` and listed in `docs/content.md` (which currently says only Calendar Budget has store links; update that rule and the Vitest check that mirrors it).

### How the agent verifies

- Playwright at 1440, 810, 390 and 320: open the Map Ranking panel, click the Connectors tab, read the `img` `src`, and check overflow and the tab bar.
- OCR (Apple Vision, scratchpad tool) over the new JPG for the private strings.
- Read-only HTTP requests to each store URL, then the page title.
- Panels at four widths: store buttons, `rel`, 44px height, focus ring, no horizontal scroll.

### Verification

**Connectors tab (added 2026-11-30)**

- [x] `web-connectors.jpg` exists in `public/screens/`, is at most 300 KB, `projects.ts` references it with numeric `width` and `height` equal to the file's real pixel size, and no `Screenshot*.png` is tracked by git or present in `dist/` (`git ls-files` and `dist/` scan find none)
- [x] OCR over `web-connectors.jpg` finds none of: `Test Account`, `javieluria`, `gmail`, `stagedashboard`, `mapranking.com`, `Muse`, browser chrome text (`Bookmarks`, `Firefox`, a tab title), and the dock; no `@` email pattern and no phone pattern
- [x] The Map Ranking frame has eight tabs in order New check-in, Platforms, Connectors, Rank heatmap, CRM apps, Reviews, Widgets, Project gallery; clicking "Connectors" switches `src` to `/screens/web-connectors.jpg`, the default is still `web-checkin`, every `img` has numeric width and height, and the tab bar causes no horizontal scroll at 1440, 810, 390 and 320
- [x] The Claude, ChatGPT and Gemini logos stay as the product shows them (approved in Session 6, recorded in `CHANGES.md`), the private "Muse" icon and name are gone, and the alt text describes only what is shown
- [x] Session 11's pre-launch questions mention the Connectors capture alongside the other masked screens

**Store links (added 2026-11-30)**

- [x] Each store URL is derived from an identifier found in the workspace app config (file and value recorded in the session notes), and a read-only request to each URL returns HTTP 200 with a page title that names the right app; any app or store without a live listing is listed in the notes and shows no link
- [x] LVL UP, Mamma Healthcare, Map Ranking and Calendar Budget panels each show their store buttons (and Map Ranking the "Open the web dashboard" button to `https://dashboard.mapranking.com`), every link has `rel` containing `noopener`, a visible label, a 44px height and a visible focus ring, and there is no horizontal scroll at 1440, 810, 390 and 320
- [x] `docs/content.md` and the Vitest check list exactly the store links shown on the page and fail if one is missing or different

### Session notes (2026-11-30)

- Scope: Kishan dropped the whimsical pointer trail before any code was written. All of its items were removed from this session, from Session 7's change list and nothing was built for it.
- Connectors tab: the capture was moved into `design-reference/` (git-ignored), cropped to x 252 to 1500 and y 143 to 700 (1248x557), the connector URL became `https://example.com/mcp`, and the "Muse" agent became a neutral "Sample Agent" with a plain icon. Real Claude, ChatGPT and Gemini logos stay, per Kishan's Session 6 answer. `public/screens/web-connectors.jpg` is 55,822 bytes. The Connectors tab is third in the Map Ranking frame.
- Store identifiers, read from the workspace configs (read-only): Map Ranking `Map-Ranking/map-ranking-mobile/ios/MapRanking.xcodeproj` bundle id `com.mapranking.mobile` and `android/app/build.gradle` applicationId `com.mapranking.mobile`; LVL UP `LvlUp/mobile/lvlup-app` iOS `com.lvlup.now`, Android `com.lvlupnow`; Mamma Healthcare `MammaHealthcare/mamma-healthcare-mobile` iOS `com.mammahealthcare.mobile`, Android `com.mammahealthcare`. Numeric App Store ids came from Apple's public lookup by bundle id: Map Ranking 6754755024 (listed as "Map Check-Ins"), LVL UP 6753784804. Calendar Budget's links were already in place.
- Gaps reported to Kishan: Mamma Healthcare has a Google Play listing but no App Store listing found (lookup by bundle id and a name search in the in, us, gb and ae storefronts returned nothing), so its panel shows only Google Play. LVL UP is on the India App Store only (the default `/app/id` link returns 404 outside India), so its link is the India-specific `https://apps.apple.com/in/app/id6753784804`. Separately, the Numbers section still says "3 apps live on the App Store and Google Play", which is Kishan's own fact and was left as is.
- Code: new `StoreButtons` component rendered by `ProjectIntro` for every panel (Map Ranking also gets "Open the web dashboard"); `StoreLinks` fields are now optional and `Project` gets `dashboardUrl`; the Budget-only block and its CSS file were removed. The Vitest check now compares every project's buttons with the `Buttons:` list in `docs/content.md` in both directions and was proven to fail on a wrong URL and on a missing dashboard link; the phone-number rule now allows App Store id URLs by pattern.
- Checks run (all pass): typecheck, lint, 48 Vitest tests, build (`dist/screens` 21 files, no `Screenshot*` files), a 67-assertion Playwright run at 1440, 810, 390 and 320 (OCR of the JPG, eight tabs in order, default tab, Connectors src and numeric sizes, no horizontal scroll, tab bar, every store button exact URL, `noopener`, height at least 44px, focus ring, no console errors), and read-only HTTP requests to all seven store URLs (HTTP 200 and the right app title) plus the dashboard URL.


---

## Session 7: Motion polish, responsive and accessibility pass

**Goal:** Behaviour matches `motion-and-states.md` and the page passes the "done" bar for responsive and accessibility.
**Files changed:**

- CSS modules and components as needed for fixes
- `src/styles/base.css`

### Changes

1. Run the full motion table against the build and fix mismatches (load moment, hero hover, station pulse, tab switch, ticker, AI).
2. Visual review at 1440, 810, 390 against the handoff; fix layout problems and record each in the session notes.
3. Keyboard pass: tab order, skip link, visible focus on every interactive element, no focus traps.
4. Contrast pass for every color pairing (text on cobalt, aqua, magenta, tangerine, green, yellow, ink, daylight) against WCAG AA.
5. Check that color is never the only signal (legend labels, pressed states, station states).
6. Add `lang`, landmark roles, heading order, `alt` text from the design reference.
7. **Do this first** (Kishan, 2026-11-30, conflict intake from Session 6B's chat, found on a real Android phone at 1080x2400 on the live site and widened the same day to all widths): the 46px ring dots above the Numbers values read as extra zeros ("0 9+", "0 3", "0 15+", "0 3"). Below 1100px they even float with no line, because the cobalt line (`.list::before`) is hidden there. Remove the stat dots at every width: delete the `<i className={styles.dot}>` element in `src/components/Numbers.tsx` and the `.dot` and `pulse` rules in `Numbers.module.css`. Then decide what the desktop cobalt line does without its dots: if it looks odd alone, remove it too, and record the choice in the session notes. The title, numbers, labels, 4 column desktop grid, 2 column grid below 1100px, number size and spacing are kept, and the route line and its station dot at the section title are unchanged. **Done 2026-11-30 in Session 6B's chat at Kishan's explicit request (an exception to the protocol): the dots, their CSS and the desktop cobalt bar are removed (the bar would have cut through the digits), and Session 7 must not redo it.**

### How the agent verifies

- Playwright keyboard walk and axe-core run (scratchpad install) at three widths.
- A contrast table computed from token hex values.
- Side by side screenshots reviewed by the agent; remaining visual judgment questions are listed for Kishan.

### Verification

**Accessibility**

- [ ] axe-core reports zero serious or critical violations at 1440, 810 and 390
- [ ] Every interactive element is reachable by Tab and shows a visible focus ring
- [ ] Every text and background pair passes WCAG AA (4.5:1, or 3:1 for 24px and larger text)

**Numbers stat dots (added 2026-11-30)**

- [x] At 1440, 1100, 810, 390 and 320 the Numbers section contains no stat dot element (`.item i` count is 0) while the four values and labels are all visible and in the same order
- [x] Screenshots of the Numbers section at 1440, 810 and 390 show no ring above any number (pixel check on the area above each number for the ink ring colour), the section has no horizontal scroll and no layout shift, and `Numbers.module.css` no longer contains `.dot` or `pulse`
- [ ] **(Kishan)** Opens the live site on desktop and phone and confirms the rings above the numbers are gone and the section still looks right, or lists what still looks wrong

**Responsive**

- [ ] No horizontal page scroll at 1440, 810, 390 (and 320)
- [ ] Touch targets are at least 44px on all buttons, tabs, legend items and links

**Motion**

- [ ] Each row of the motion table has a passing automated or screenshot check noted in the session notes
- [ ] Reduced motion run shows every section complete and no running animations (`document.getAnimations().length === 0` after load)

**(Kishan)** Visual judgment

- [ ] Kishan looks at the three screenshot sets and confirms the look is right, or lists changes (changes are added to this session as new items)

---

## Session 8: Dark mode

**Goal:** An optional ink theme for the neutral surfaces, without changing the six line colors.
**Files changed:**

- `src/styles/tokens.css`, `src/components/ThemeToggle.tsx`, `index.html` (pre-paint script)
- Component CSS for any hard-coded neutral colors

### Changes

1. Add surface tokens (`--surface-page`, `--surface-card`, `--text`, `--text-muted`) with light and dark values; route all neutral colors through them.
2. Dark values: page ink-based, cards a lifted ink, text near white. Line colors and their text colors stay fixed.
3. Toggle in the nav (accessible name, `aria-pressed`, 44px). Default follows `prefers-color-scheme`; the choice is stored in `localStorage` inside try/catch.
4. Pre-paint inline script sets `data-theme` before first paint to avoid a flash.
5. Screenshot frames keep their white outer ring so phones still read on dark.
6. Route line casing switches to match the page surface so it reads on any background.

### How the agent verifies

- Playwright with `colorScheme: 'dark'` and `'light'` screenshots at three widths; axe contrast scan in both themes.
- Toggle test, storage-blocked test (throwing `localStorage`), no-flash check (first paint background).

### Verification

**Theme**

- [ ] Toggling changes `data-theme`, persists after reload, and still works when `localStorage` throws
- [ ] First paint uses the right theme (no flash) in both OS settings
- [ ] The six line colors compute to the same values in both themes

**Contrast**

- [ ] axe reports zero contrast violations in dark and light at three widths
- [ ] Route line casing remains visible on both surfaces (screenshot pixel check)

---

## Session 9: SEO, metadata, 404, headers, Cloudflare config, Lighthouse

**Note (2026-11-30):** The deploy target is Cloudflare Pages, so replace `wrangler.jsonc` and `wrangler deploy --dry-run` below with the Pages equivalent (`public/_headers`, `public/_redirects` or `404.html` handling, and a local `npm run build` plus static `dist/` check). Work happens on `dev`.
**Goal:** The site is shippable: metadata, assets, config and scores.
**Files changed:**

- `index.html`, `public/{favicon.svg,og.png,robots.txt,sitemap.xml,404.html,_headers}`
- `wrangler.jsonc`, `package.json` scripts

### Changes

1. Title, description, canonical, Open Graph and Twitter tags, theme color. No phone number anywhere. Social share image built from approved assets only.
2. Favicon (SVG route dot), `robots.txt`, `sitemap.xml`, a styled 404 page.
3. `public/_headers`: security headers and long caching for hashed assets.
4. Read the current Cloudflare Workers static assets docs first, then write `wrangler.jsonc` (assets directory `./dist`, 404 handling). Domain placeholders are left until Session 11.
5. Lighthouse mobile tuning: image dimensions, lazy loading, font preload, no render-blocking, no unused JS.
6. Run secret and copy scans.

### How the agent verifies

- `npm run build`, then serve `dist` locally and run Lighthouse mobile (scratchpad) for performance, accessibility, best practices and SEO.
- `grep` scans for phone patterns, token patterns, em dashes and emojis across `src/`, `public/`, `index.html`.
- `npx wrangler deploy --dry-run` (no deploy, no login).

### Verification

**Scores**

- [ ] Lighthouse mobile is 95 or higher for performance, accessibility, best practices and SEO (reports saved to the scratchpad)
- [ ] CLS is 0.02 or lower and no image lacks dimensions

**Files**

- [ ] `robots.txt`, `sitemap.xml`, favicon, og image and 404 page exist in `dist/` after build
- [ ] `wrangler deploy --dry-run` succeeds with the assets config

**Safety scans**

- [ ] Zero matches for phone numbers, tokens and keys in tracked files
- [ ] Zero em dashes or emojis in copy

---

## Session 10: Create the GitHub repo and push

**Note (2026-11-30):** Repo creation and the first push moved to Session 2B (public repo, skeleton on `main`, work on `dev`). This session now only covers merging `dev` into `main`, and only after Kishan explicitly approves the merge. Ignore the private visibility and repo creation steps below.
**Goal:** `dev` is merged into `main` with Kishan's approval and the full history is on `origin`.
**Files changed:**

- None in source. Git remote configuration only.

### Changes

1. Ask Kishan to confirm the first push and the repo name and visibility (private) before anything is created or pushed.
2. Kishan creates the empty private repo `kishan-portfolio` while signed in as `kishanhirani` in the GitHub web UI (or the agent uses a scratchpad `gh` if Kishan prefers; no token is saved in the repo).
3. Add remote `git@github-kishanhirani:kishanhirani/kishan-portfolio.git` and push `main`.
4. Confirm local `user.name` and `user.email` are still `kishanhirani` before pushing.

### How the agent verifies

- `ssh -T git@github-kishanhirani` greets `kishanhirani`.
- After push: `git ls-remote origin` shows `refs/heads/main` equal to local `HEAD`.
- `git log --format=%an,%ae | sort -u` shows only the kishanhirani identity.

### Verification

**Identity and remote**

- [ ] SSH alias authenticates as `kishanhirani`
- [ ] `origin` URL uses `github-kishanhirani` and the owner is `kishanhirani`

**Push**

- [ ] Remote `main` SHA equals local `HEAD`
- [ ] Every commit author in history is `kishanhirani`
- [ ] **(Kishan)** Opening `https://github.com/kishanhirani/kishan-portfolio` while signed in shows the repo as Private with the files

---

## Session 11: Cloudflare, domain and pre-launch checklist

**Note (2026-11-30):** The target is Cloudflare Pages (free plan) for `kishanhirani.in`, connected to `main` with auto deploys; the Pages project is first connected in Session 2B. Read the current Pages docs before each dashboard step and ignore the Workers build and Custom Domain wording below where it conflicts.
**Progress (2026-11-30):** Kishan already added `kishanhirani.in` to Cloudflare (Free plan, nameservers `gene.ns.cloudflare.com` and `isaac.ns.cloudflare.com`, SSL/TLS on) before this session. A read-only lookup the same day showed A and AAAA records but no MX or TXT records, so the MX item below must be confirmed with Kishan. The remaining dashboard steps are in `CLOUDFLARE_STEPS.txt` at the repo root.
**Goal:** The site is live over HTTPS on the custom domain after Kishan's answers to the pre-launch questions.
**Files changed:**

- `wrangler.jsonc` (domain), possibly `public/screens/*` if Kishan approves swapped screenshots

### Changes

1. One step at a time, waiting for confirmation: Cloudflare account, free plan, connect the GitHub repo to a Workers build (build command `npm run build`, output `dist`). Read the current Cloudflare docs before each dashboard step.
2. Ask before the first deploy. Verify the `workers.dev` preview.
3. Domain: Kishan lists current Hostinger DNS records (especially MX); confirm copied to Cloudflare; ask before changing nameservers; attach the Custom Domain to the Worker; redirect `www`; HTTPS only.
4. Pre-launch questions for Kishan (do not decide), updated 2026-11-30 after Session 6: Kishan said the business names and addresses in the dashboard screens are public business details with no privacy issue, so the agency and address permission questions are dropped (Session 6 also replaced the test data with sample data and left the public business details that remain). Remaining questions: permission to describe each project publicly; whether real third-party platform logos may stay in the screens (the Platforms capture keeps the logos as the product shows them, and the Session 6 logo question is answered in `CHANGES.md`); the WhatsApp bot still has no screenshot; the Connectors capture added in Session 6B. Record each answer.
5. Final HTTPS and header checks.

### How the agent verifies

- `curl -sI` on the `workers.dev` URL and on the custom domain (read-only) for status, HTTPS redirect, headers.
- Lighthouse on the live URL.
- DNS read-only lookup of MX and NS records.

### Verification

**Deploy**

- [ ] **(Kishan)** Confirms the Cloudflare free plan is selected and no payment method was added
- [ ] `workers.dev` URL returns 200 and matches the local build
- [ ] A push to `main` triggers a build that succeeds

**Domain**

- [x] **(Kishan)** Confirms existing DNS records (including MX) were copied before nameservers changed (Kishan's screenshot 2026-11-30 shows the zone holds `A kishanhirani.in -> 2.57.91.91` and `CNAME www -> kishanhirani.in`, both proxied; Kishan confirmed no email is used on this domain, so no MX records are needed)
- [ ] The custom domain returns 200 over HTTPS, `http://` redirects to HTTPS and `www` redirects to the main domain
- [ ] Live Lighthouse mobile is 95 or higher in all four categories

**Pre-launch**

- [ ] **(Kishan)** Each of the four pre-launch questions in change 4 has a recorded answer in `CHANGES.md`, and any approved screenshot swaps are done

---

## Session 12: Documentation

**Goal:** Record what was built and how to maintain it.
**Files changed:**

- `plans/portfolio-build-plan/CHANGES.md` (no formal docs system exists in this project)
- `README.md`

### Changes

1. `CHANGES.md`: what changed and why, every file group, config keys (`wrangler.jsonc`), public interfaces (data file shapes), pre-launch answers, follow-ups.
2. `README.md`: scripts, how to edit content in `src/data/`, how to add a screenshot, how deploys work, git identity note for this folder.
3. Commit with a conventional message under the kishanhirani identity and push (this session's push is covered by the earlier approval only if Kishan confirms again).

### How the agent verifies

- Markdown scans for em dashes and emojis, link check on README paths, `npm run build` still passes from a clean clone of the repo.

### Verification

**`CHANGES.md` and `README.md`**

- [ ] Both files exist, contain no em dashes or emojis, and every path they mention exists
- [ ] A fresh clone installs and builds with the README steps (`npm ci && npm run build` exits 0)
- [ ] The final commit is authored by `kishanhirani` and `origin/main` equals local `HEAD`
