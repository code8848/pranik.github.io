# pranikkoirala.com (2026 redesign)

Single-page site built with Astro + Tailwind, deployed on Vercel.

## Edit content
Almost all copy and links live in `src/data/site.ts` (projects, timeline, socials, video id).
The About text is in `src/pages/index.astro`.

## Run locally
```
cd site
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

## Blog section
Latest 3 posts come from the Substack RSS feed (`SUBSTACK_FEED` in `src/data/site.ts`) at build time.
To refresh after a new post, redeploy (or add a Vercel Deploy Hook on a daily schedule).

## Deploy (Vercel)
Import the GitHub repo in Vercel, set **Root Directory** to `site`, framework preset Astro.
Old Jekyll URLs are redirected in `vercel.json`.
