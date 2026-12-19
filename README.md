# Dr. Rizvi's portfolio

Static site built with Eleventy. Content lives in `src/_data/*.json`, and layout in `src/*.njk`
and `src/_includes/base.njk`. The professor edits content through `/admin` (Sveltia CMS).

## Commands
- `npm install` once, then `npm start` for a live preview at http://localhost:8080
- `npm run build` writes the site to `_site/`

## Live site and editing
- Site: https://shamsrizvi.com/ (rebuilds automatically on every push to `main`)
- Editor: https://shamsrizvi.com/admin/
- Only GitHub accounts with write access to the repo can save (`shams-rizvi`, `hindesh`).

### Signing in to the editor (personal access token)
1. Signed in as `shams-rizvi`, open https://github.com/settings/personal-access-tokens/new
2. Name it, choose the longest expiry, **Only select repositories** > `shams-rizvi/portfolio`.
3. Repository permissions: **Contents: Read and write**. Generate and copy the token.
4. At /admin choose **Sign in with token** and paste it. The browser remembers it.
5. The token expires (max 1 year). Make a new one before then. Never share it.

## Notes
- The original hand-written site is kept in `site/` and `photos/` as a backup; delete once happy.

## Domain
`shamsrizvi.com` is registered at Hostinger. DNS (Hostinger hPanel > DNS): four `A` records on `@`
(185.199.108.153, .109.153, .110.153, .111.153) and `CNAME www` -> `shams-rizvi.github.io`.
Custom domain is set in the repo's Settings > Pages. Keep "Enforce HTTPS" ticked.
