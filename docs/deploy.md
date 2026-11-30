# Git, Cloudflare and domain goals

## Cost: $0
- GitHub private repo, Cloudflare Free plan (DNS, HTTPS, static asset hosting, Git builds).
- Do not enable any paid plan or add a payment method.
- The domain stays registered at Hostinger. No transfer and no Hostinger hosting plan needed.

## GitHub
- Private repository named `kishan-portfolio`, default branch `main`.
- `.gitignore` covers `node_modules`, `dist`, `.env*`, `.wrangler`, `.DS_Store`.
- Small commits per step. Ask before the first push.

## Cloudflare
- Deploy as **Workers static assets** (what Cloudflare now points new projects to, rather than Pages).
- `wrangler.jsonc` with the assets directory set to the Vite output (`./dist`) and 404 handling.
- Connect the GitHub repo in the Cloudflare dashboard so every push to `main` builds and deploys,
  and other branches give preview links.
- Check the current Cloudflare docs before configuring; settings change.

## Domain
- Add the Hostinger domain to Cloudflare on the Free plan, then replace the nameservers in
  Hostinger with the two Cloudflare gives. Registration stays at Hostinger.
- Before changing nameservers, confirm existing DNS records, especially email (MX), were copied.
- Attach the domain as a Custom Domain on the Worker. Redirect `www` to the main domain (or the reverse).
- HTTPS only.

## After launch
- Sensible cache and security headers via `public/_headers`.
- Optional: Cloudflare Web Analytics (no cookies).
- Update the resume's portfolio link to the new domain.
