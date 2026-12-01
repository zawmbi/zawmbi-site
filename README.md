# zawmbi-site

The source for [zawmbi.com](https://zawmbi.com), the portfolio of Linda Mansour, a software
engineer in Chicago. It covers my experience, the apps I've shipped (Monitr, Attendize, Shut,
Animal Restaurant Tracker), research software (PhyLabeler, MissMap), and one client website.
It also hosts the support page and privacy policies that the App Store listings link to.

It is a static [Astro](https://astro.build) site with no client framework.

## Run it locally

Requires Node.js 18.20+ (20 or 22 recommended).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview   # serve dist/ locally
```

## Layout

- `src/pages/`: one file per route. `privacy/`, `attendize/privacy.astro` and `shut.astro` are
  linked from App Store listings, so keep their URLs and wording stable.
- `src/data/`: the content (experience, projects, case-study text) as typed data.
- `src/assets/`: screenshots. They are referenced by path (e.g. `'shut/2-home.webp'`) and
  resized to avif/webp at build time by `astro:assets`. A path with no file renders nothing.
- `src/components/`: nav, footer, carousel, image slot, and the pixel-art mascot.
- `public/`: files served as-is: favicon, `og.png`, `robots.txt`, `_redirects`, mascot GIF.
- `scripts/make-og.mjs`: regenerates `public/og.png` (`node scripts/make-og.mjs`).

## Deploy

The site deploys to Cloudflare as a Workers static-assets project configured in
`wrangler.toml`: `npm run build` writes `dist/`, and `npx wrangler deploy` uploads it and
serves it on the custom domains `zawmbi.com` and `zawmbi.dev`. `public/_redirects` holds the
301s that keep old privacy-policy links working, and `dist/404.html` is served for missing
paths.
