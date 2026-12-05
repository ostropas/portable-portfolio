# pavel-ostroukhov.eu (v2)

Portfolio site for Pavel Ostroukhov, Senior Unity Developer. Static site built with [Astro](https://astro.build).

## Concept

The site is designed like a frame profiler: graphite surfaces, condensed mono labels, one warm signal
colour (amber), and the profiler's category colours used only where data is shown. The hero leads
with the strongest result (frame time halved on The Walking Dead: Aftermath) and an interactive
before/after frame-time graph.

- Display: Big Shoulders Display · Body: Instrument Sans · Labels and data: Martian Mono
- Fonts are self-hosted through Fontsource. There is no tracking or analytics.

## Editing content

All copy lives in `src/data/site.ts`: profile, hero, readouts, games, stack, history and side projects.
Game images are in `src/assets/projects/` and Astro optimizes them at build time.

Rule for copy: no number goes on the site unless it is real.

## Pages

- `/` home: hero, shipped games, how I work, history, side projects, contact
- `/work/twd-frame-time/` case study. See the `TODO(pavel)` comment at the top of the file
  for the evidence (profiler captures, real ms numbers) that would make it stronger.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview
```

## Deploy

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to `main`.
For the custom domain, set it under the repository's Settings → Pages.
