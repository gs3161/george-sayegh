# George Sayegh — Portfolio / CV

Personal CV & portfolio site for George Sayegh, Cloud Engineer (Azure &
infrastructure), Stockholm/Solna. Built with [Astro](https://astro.build) +
[Tailwind CSS v4](https://tailwindcss.com), deployed to GitHub Pages via
GitHub Actions. Primary domain: **https://654465.xyz**
(fallback: https://gs3161.github.io).

All CV content lives in one typed data file: `src/data/cv.ts` — edit there,
push, and the site redeploys automatically.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview
```

## Deploy to GitHub Pages (one-time setup)

### Option A — user site repo (recommended, clean URL)

1. On GitHub, create a **public** repo named exactly `gs3161.github.io`
   (no README/.gitignore — this repo already has them).
2. Push this code:
   ```bash
   git remote add origin https://github.com/gs3161/gs3161.github.io.git
   git push -u origin main
   ```
3. In the repo: **Settings → Pages → Build and deployment → Source:
   GitHub Actions**.
4. The included workflow (`.github/workflows/deploy.yml`, using
   `withastro/action` + `actions/deploy-pages`) builds and deploys on
   every push to `main`. First deploy takes ~1–2 minutes.
5. Site is live at https://gs3161.github.io — then add the custom
   domain below.

### Option B — project repo (e.g. `portfolio`)

Same steps with repo name `portfolio`, but the site URL becomes
`https://gs3161.github.io/portfolio/`. In
`.github/workflows/deploy.yml` change the build env to
`SITE_URL: https://gs3161.github.io` and `BASE_PATH: /portfolio`, and
delete `public/CNAME` unless you use the custom domain (with the custom
domain, keep `SITE_URL: https://654465.xyz` and `BASE_PATH: /` as-is).

## Custom domain 654465.xyz (Cloudflare DNS)

`public/CNAME` already contains `654465.xyz`, so GitHub Pages will claim
the domain on deploy. You just need DNS in Cloudflare
(dashboard → 654465.xyz → DNS → Records):

| Type  | Name | Target / Value              | Proxy status |
|-------|------|-----------------------------|--------------|
| CNAME | @    | `gs3161.github.io`          | DNS only     |
| CNAME | www  | `gs3161.github.io`          | DNS only     |

Notes:

- Cloudflare supports CNAME flattening at the apex (`@`), so the root
  record above works.
- Keep proxy **off (grey cloud / DNS only)** at least until GitHub has
  issued the HTTPS certificate — GitHub needs to see the DNS pointing
  directly at Pages to validate the domain. After that you may enable
  the orange-cloud proxy if you want, with SSL/TLS mode **Full**.
- Alternative to the apex CNAME: four `A` records for `@` pointing to
  GitHub Pages IPs `185.199.108.153`, `185.199.109.153`,
  `185.199.110.153`, `185.199.111.153` (plus `AAAA` records
  `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`,
  `2606:50c0:8003::153`). Use either CNAME flattening or A/AAAA, not both.
- In the GitHub repo: **Settings → Pages → Custom domain** should show
  `654465.xyz`; tick **Enforce HTTPS** once the certificate is ready
  (can take up to ~24 h, usually much less).
- Optional but recommended: verify the domain under GitHub
  **Settings → Pages → Verified domains** (adds a TXT record in
  Cloudflare) to prevent domain takeover.

## Structure

```
src/
  data/cv.ts          # all CV content (edit this)
  layouts/Base.astro  # head, SEO, JSON-LD, reveal-on-scroll
  components/Section.astro
  pages/index.astro   # hero, about, experience, projects, skills,
                      # certifications, education/languages, contact
  pages/404.astro
  styles/global.css   # Tailwind v4 theme + custom touches
public/
  CNAME               # 654465.xyz
  favicon.svg, robots.txt
.github/workflows/deploy.yml
```

No phone number or home address is published. Contact is email +
GitHub only.
