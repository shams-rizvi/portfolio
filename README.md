# Dr. Rizvi's portfolio

Static site built with Eleventy. Content lives in `src/_data/*.json`, and layout in `src/*.njk`
and `src/_includes/base.njk`. The professor edits content through `/admin` (Sveltia CMS).

## Commands
- `npm install` once, then `npm start` for a live preview at http://localhost:8080
- `npm run build` writes the site to `_site/`

## Still to do when the GitHub account exists
1. Create a **public** repo and push this folder to branch `main`.
2. Repo Settings > Pages > Source: **GitHub Actions**.
3. In `src/admin/config.yml` replace `OWNER/REPO` with the real repo.
4. In `.github/workflows/deploy.yml` set `PATH_PREFIX` to `/` if using a custom domain or a
   `<user>.github.io` repo; keep it as is for `<user>.github.io/<repo>/`.
5. Add the professor's GitHub account as a collaborator (Write access), and turn on 2FA for it.
   Only accounts with write access can save changes.
6. Sign-in: either paste a fine-grained token (Contents: read/write, this repo only) at /admin, or set up
   a GitHub OAuth App plus a small OAuth proxy (e.g. a Cloudflare Worker) and set `base_url` in config.yml.

## Notes
- The original hand-written site is kept in `site/` and `photos/` as a backup; delete once happy.
