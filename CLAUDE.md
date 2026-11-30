# Project: Kishan Hirani portfolio ("The Route Map")

## Goal
A one page portfolio for Kishan Hirani, Full-Stack Mobile Developer.
Within 10 seconds a visitor (hiring manager, founder or client, often remote and non-technical)
should see that he builds whole products (mobile, backend, web), then email him.

It must feel colorful, vibrant, modern, dynamic and unique. It must not look like a template.

## Read first
1. `docs/design.md`
2. `docs/content.md`
3. `docs/motion-and-states.md`
4. `docs/deploy.md`
5. `design-reference/Main.dc.html`: the approved design. Where a doc is unclear, this wins.
   It uses a design tool's own template syntax (`{{ }}`, `sc-for`, `DCLogic`).
   Read it for layout, values and behaviour. Rewrite it properly; do not port it line by line.

## Budget: $0
- Everything must run on free tiers. The only cost is the domain Kishan already owns (bought at Hostinger).
- No paid hosting, plugins, fonts, forms or analytics. If anything would cost money, stop and say so.

## Stack
- Default: React + TypeScript + Vite, static single page. No backend, no database.
- React is not a must. If another free static option is clearly better here (for example Astro),
  say why in the plan and let Kishan choose.
- Plain CSS or CSS Modules with design tokens as CSS variables. No UI kit.
- Hosting: Cloudflare Workers static assets. Source: GitHub.
- Content (copy, projects, skills) lives in typed data files, separate from components.
- The folder is not empty. Scaffold around the existing files, do not overwrite them.

## Order of work (stop for approval after each)
1. Plan.
2. Scaffold, tokens, fonts, layout shell, `git init` with a first commit.
3. Hero and navigation.
4. Numbers, ticker, four project panels.
5. Remaining sections and contact.
6. Motion, route line, responsive and accessibility pass.
7. Create the GitHub repo and push.
8. Connect Cloudflare, then the domain.
9. Pre-launch checklist.

Ask before the first push, the first deploy and any DNS change.
For account, GitHub, Cloudflare and domain setup: give one step at a time and wait for confirmation.

## Rules
- Use only the facts in `docs/content.md`. No invented metrics, testimonials, logos or awards.
- No phone number anywhere, including metadata, with one exception approved by Kishan on 2026-11-30: the single `https://wa.me/919408088399` WhatsApp link in the contact row. Kishan's own contact details may be public; the rule exists to keep client data private.
- No em dashes and no emojis in the copy.
- No stock photos, skill percentage bars, soft gradient washes, glassmorphism or black plus neon look.
- Only use images from `public/screens/`. Never add raw, unmasked screenshots to the repo.
- No secrets or tokens in the repo.

## Done means
- Matches the design at 1440, 810 and 390 wide, checked in a real browser with screenshots.
- Works by keyboard, visible focus, 44px touch targets, WCAG AA contrast, color is never the only signal.
- "Reduce motion" shows everything static and complete.
- Lighthouse 95+ for performance, accessibility, best practices and SEO on mobile.
- Images are responsive, lazy below the fold, with set dimensions (no layout shift).
- Title, description, social share image, favicon, `robots.txt`, sitemap and a 404 page exist.
- Live on the custom domain over HTTPS.

## Pre-launch checklist (ask Kishan, do not decide)
- The design was never visually reviewed end to end. Report and fix layout problems.
- Client permission: "Map Ranking Marketing Agency" and its street address appear in web screenshots,
  and "Denver" appears in check-in text.
- Test data is visible ("Test user", "23, Check, Check", transactions named "10" and "231").
  Offer to swap in cleaner demo screenshots.
- Client permission to describe each project publicly.
- WhatsApp bot has no screenshot yet.
