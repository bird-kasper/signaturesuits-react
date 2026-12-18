# Signature Suits

The React site for Signature Suits, a suit and tailoring shop in Bulawayo. It opens with a cloth curtain that parts on the logo, stitches the name beside it, then settles both into the hero.

## Stack

Vite, React 19 and TypeScript. Tailwind v4 with shadcn/ui components. GSAP and ScrollTrigger for motion, Lenis for smooth scroll. Three self-hosted fonts: Bodoni Moda, Hanken Grotesk and JetBrains Mono.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check and build to dist/
npm run lint
```

Node 22 or newer.

## Deploying

The site works at a domain root or under a sub-path. Two environment variables set the target at build time:

| Variable | Default | Purpose |
|---|---|---|
| `VITE_BASE` | `/` | URL prefix for assets. GitHub Pages uses `/<repo>/`. |
| `VITE_SITE_URL` | the surge.sh URL | Canonical, share-card and sitemap address. |

Pushing to `main` builds and publishes to GitHub Pages through `.github/workflows/pages.yml`. For surge.sh, run `npm run build` and `npx surge dist signaturesuits.surge.sh`.

## Where things live

- `src/components/` has one file per section: Intro, Hero, Rack, Ambassador, Lookbook, Shop, Notes, Visit.
- `src/data/content.ts` holds the copy, the looks and the reviews.
- `src/lib/motion.ts` sets up GSAP, ScrollTrigger and Lenis. `src/lib/curtain.ts` draws the curtain.
- `public/img/` has the photographs. Use `asset('img/...')` from `src/lib/asset.ts` when referencing them in code.
