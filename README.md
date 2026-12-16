# GLT Awards · 2026

The Global Leaders Tribe year-end community awards platform. This repository contains the current production Cloudflare Worker, the immersive public nomination and voting experience, and the protected administration dashboard.

## Live application

- [Community awards](https://glt-awards-2026.sheblossoms-wgn.workers.dev/)
- [Administration](https://glt-awards-2026.sheblossoms-wgn.workers.dev/admin)

## Features

- Nine community awards, with the Global Leader Award as the finale.
- Anonymous, browser-based nominations and voting.
- Admin overview, shortlist management, weighted committee assessments, results, CSV exports, certificates, and ceremony reveal.
- Shared persistent storage through Cloudflare Durable Objects.

## Local development

```sh
npm install
npm run check
npm run dev
```

For local admin access, create a `.dev.vars` file containing `ADMIN_KEY=your-local-development-key`. Never commit this file or production secrets.

## Deployment

The backend runs on Cloudflare Workers, not GitHub Pages. To deploy from this repository, authenticate Wrangler with the Cloudflare account that owns the existing Worker. The checked-in `wrangler.jsonc` describes its Durable Object binding and migration. Keep the existing Worker name and storage namespace; do not delete or recreate its Durable Object. Review the target account and binding before deploying.

For a new environment, configure `ADMIN_KEY` as a Worker secret using `npx wrangler secret put ADMIN_KEY`. The existing production secret is managed in Cloudflare and is not included in this repository.

```sh
npm run deploy
```

This repository does not contain live nominations, vote records, or the administrator key. Browser-based identity reduces accidental duplicates but is not verified member authentication. The connected Vercel project builds the frontend on pushes to main.

## Vercel frontend

Vercel builds the HTML from `worker.js` into `dist/index.html`. `/admin` serves the same frontend; `/api/*` is reverse-proxied to the existing Cloudflare Worker. Both domains use the same nominations, votes, and administrator secret. No new database or secret is needed on Vercel. The build does not run Wrangler or deploy to Cloudflare.

```sh
npm run build
```

Do not delete or recreate the Cloudflare backend when deploying the frontend.
