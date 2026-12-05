# pavel-ostroukhov.eu (v2)

Portfolio site for Pavel Ostroukhov, Senior Unity Developer. Static site built with [Astro](https://astro.build).

## Concept

Game chapters. The site reads like a press kit: the intro and closing sections sit on warm paper,
and each game is a chapter in colours sampled from its key art. As you scroll, the whole page takes
on the colours of the chapter in view (theme script in `src/layouts/Base.astro`). Without JS, each
block simply paints its own background.

- Display and labels: Archivo (expanded widths) · Body: Schibsted Grotesk
- Fonts are self-hosted through Fontsource. There is no tracking or analytics.

## Editing content

All copy lives in `src/data/site.ts`: profile, hero, games (pitch, "what I built" systems, theme
colours, images, links), more games, stack, history and side projects. Game images are in
`src/assets/projects/` and Astro optimizes them at build time.

Rule for copy: no number goes on the site unless it is real.

## Pages

- `/` home: art-wall hero, one chapter per game, also shipped, about, history, contact
- `/games/<slug>/` one page per game, generated from the data file, ending with a link to the next game
- `/cv/` in-browser CV with Print and Download PDF. Text lives in `src/data/cv.ts`; keep it in sync with
  `public/Pavel_Ostroukhov_CV.pdf`. The phone number is left out of the HTML on purpose.

## Wanted content

- Short muted gameplay clips (5 to 10 s) per game, ideally of features I built
- Screenshots of my own systems (event screens, gear UI, meta map)
- Names and icons of the hyper-casual games (see `moreGames` in the data file)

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
