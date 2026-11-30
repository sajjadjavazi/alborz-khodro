# Task — publish temporary GitHub Pages preview   · Effort: Medium
1. Copy `docs/deploy/pages-preview.yml` to `.github/workflows/pages-preview.yml` (create folders).
2. `web/scripts/pages-base.mjs` already exists (post-build: prefixes root-relative URLs with `/alborz-khodro`, adds noindex, robots Disallow). Test locally: `cd web && npm run build && node scripts/pages-base.mjs dist /alborz-khodro` → check a few HTML/CSS files that links/fonts/images/_astro now start with `/alborz-khodro/` and nothing is double-prefixed. Then `npm run build` again to restore a clean dist.
3. Commit everything pending (incl. hero change: Tiggo 8 Pro) — `ci: temporary GitHub Pages preview` — and push to main.
4. After Sajjad made the repo public and set Pages → Source = GitHub Actions, check the run with `gh run list` / `gh run view` if gh is installed; otherwise tell Sajjad to open the Actions tab. Fix any build failure (e.g. Node version, npm ci) and push again.
5. Note in HANDOFF: preview URL https://sajjadjavazi.github.io/alborz-khodro/ (temporary, noindex, form does not send — no PHP on Pages). STOP.
