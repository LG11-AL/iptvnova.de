# IPTV Nova: GitHub source and Cloudflare hosting

Repository: https://github.com/LG11-AL/iptvnova.de

The existing Cloudflare Pages project `iptvnova` continues serving `iptvnova.de`. No DNS change or GitHub Pages activation is needed. GitHub Actions builds and deploys on pushes to `main`, or via a manual workflow run.

## Required configuration

In repository Settings > Secrets and variables > Actions, configure:

- `CLOUDFLARE_API_TOKEN`: a Cloudflare token with Account / Cloudflare Pages / Edit permission scoped to the hosting account.
- `CLOUDFLARE_ACCOUNT_ID`: the account containing the existing `iptvnova` project.

The trial backend's `TREX_API_KEY` and `RESEND_API_KEY` stay in the existing Cloudflare project's secrets. Never put these in source code, the upload archive, or GitHub Actions logs.

The deployment uses the existing project's custom domains, routes, Worker, and secrets. The separately hosted WhatsApp contact service stays unchanged.

## Local development

Use Node.js 22. Run `npm ci`, `npm run build`, and `npm run preview`. The local preview serves static pages only and does not issue trial accounts.

## Upload scope

The prepared source archive contains `src`, `public`, the build/preview scripts, package and Vite configuration, the deployment workflow and this guide. It excludes dependency folders, build outputs, local reports and backups, credentials, and shared contact-service administration files.

Repository upload and automatic deployment are pending authenticated GitHub write access and repository secret configuration. Preparing the workflow locally does not activate it on GitHub.
