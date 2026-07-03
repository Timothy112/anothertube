# Deploying Reel Forge

The app is a standard Next.js 14 project, so it deploys cleanly to any
Next-compatible host. Vercel is the path of least resistance since it's
built by the Next.js team; Netlify is a solid second option.

## Option A — Vercel (recommended)

1. Push this folder to a GitHub (or GitLab/Bitbucket) repo:
   ```bash
   cd reel-forge-studio
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-repo-url>
   git push -u origin main
   ```
2. Go to https://vercel.com/new and import that repo. Vercel auto-detects
   Next.js — no config needed beyond what's already in `vercel.json`.
3. Before the first deploy, add environment variables under
   **Project → Settings → Environment Variables**, using the names in
   `.env.example` (only fill in the ones for providers you've actually
   connected — the app runs fine with all of them empty, using the mock
   pipeline).
4. Click **Deploy**. You'll get a `*.vercel.app` URL; attach a custom
   domain under **Settings → Domains** if you want one.
5. Every subsequent push to `main` redeploys automatically.

## Option B — Netlify

1. Push to a git repo as above.
2. https://app.netlify.com/start → import the repo.
3. Build command: `npm run build`. Publish directory: `.next`
   (Netlify's Next.js runtime plugin handles the rest automatically once
   it detects `next` in `package.json`).
4. Add the same environment variables from `.env.example` under
   **Site configuration → Environment variables**.

## Option C — Your own server / Docker

```bash
npm install
npm run build
npm run start   # serves on port 3000
```
Put this behind a reverse proxy (nginx/Caddy) with TLS, and set the same
environment variables in your process manager (systemd, pm2, or a Docker
`--env-file`).

## Before you go live: wire the real pipeline

Deploying as-is gives you the full UI running on the mock pipeline —
useful for a client demo or investor walkthrough, but it won't actually
generate scripts, audio, or video yet. To make it functional:

1. Add server-side route handlers under `app/api/` (e.g.
   `app/api/generate-script/route.ts`) that call each provider using the
   environment variables above.
2. Swap the corresponding function bodies in `lib/mockPipeline.ts` to
   `fetch()` those new routes instead of returning placeholder data.
3. Redeploy — env vars set in Vercel/Netlify are picked up automatically
   at build/runtime, no code changes needed beyond step 2.

See the "Wiring in real providers" section in `README.md` for which
provider maps to which stage.
