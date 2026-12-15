// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// Deployment targets
// - Custom domain (primary): https://654465.xyz  -> base: '/'
// - GitHub user site:        https://gs3161.github.io -> base: '/'
// - Project repo alternative: https://gs3161.github.io/<repo>/
//   set SITE_URL=https://gs3161.github.io and BASE_PATH=/<repo> in the
//   GitHub Actions workflow env (see .github/workflows/deploy.yml).
const site = process.env.SITE_URL ?? 'https://gs3161.github.io';
const base = process.env.BASE_PATH ?? '/george-sayegh';

export default defineConfig({
  site,
  base,
  output: 'static',
  vite: {
    plugins: [tailwindcss()],
  },
});
