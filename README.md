# begad.

personal website — the engineering-notebook edition. graph paper, draggable stickers, casual copy.

## run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## edit content (no code needed)

| what | where |
|---|---|
| currently section, projects, story timeline, statuses, links | `lib/data.ts` |
| hero stickers + headline copy | `components/Hero.tsx` |
| notes / blog posts | `content/notes/*.md` (frontmatter: `title`, `date`, `excerpt`) |
| footer copy | `components/Sections.tsx` |

To add a note: drop a new `.md` file in `content/notes/`. It shows up automatically, newest first.

The two existing notes are **starter drafts** — replace them with your own writing.

## design tokens

Colors, shadows, and radii all live as CSS variables at the top of `app/globals.css`. Fonts are set in `app/layout.tsx` (Bricolage Grotesque / Wix Madefor Text / Shantell Sans / IBM Plex Mono via `next/font`).

## deploy

Static-friendly Next.js app — deploys as-is to Vercel, or anywhere that runs `next build && next start`.
