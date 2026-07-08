# Deploying begadmoussa.com

This site is a **static export** (Next.js `output: "export"`). It builds to `out/`,
which Cloudflare Pages serves directly — no server runtime.

## Hosting: Cloudflare Pages (connected to GitHub)

Every push to `main` triggers an automatic rebuild + deploy.

### Build settings (set once, in the Pages project)

| Setting                 | Value                            |
| ----------------------- | -------------------------------- |
| Framework preset        | Next.js (Static HTML Export)     |
| Build command           | `npm run build`                  |
| Build output directory  | `out`                            |
| Env var                 | `NODE_VERSION` = `20`            |

### Custom domain

`begadmoussa.com` is managed by Cloudflare, so:

1. Pages project → **Custom domains** → **Set up a custom domain**
2. Add `begadmoussa.com`, then **Activate domain**
3. Repeat for `www.begadmoussa.com` (auto-redirects to apex)

SSL is issued automatically. Live within ~1–2 minutes.

## Updating the site

1. Edit content:
   - Projects / "currently" / story / links → `lib/data.ts`
   - Notes → add a `.md` file in `content/notes/` (with frontmatter)
2. `git add -A && git commit -m "..." && git push`
3. Cloudflare rebuilds and redeploys automatically (~90s).

## Building locally

```bash
npm install       # first time only
npm run dev        # local dev at http://localhost:3000
npm run build      # produce the static ./out folder
```
