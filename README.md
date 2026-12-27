# @handcut/site-kit

Shared Astro + Tailwind CSS v4 design system, components, interactive Bayer 8×8 dither engine, demo video encoder, and central product catalog for [**Handcut**](https://handcut-sh.github.io/) websites.

## Used by

- [Handcut Portal](https://github.com/handcut-sh/handcut-sh.github.io) (`https://handcut-sh.github.io/`)
- [Shinku](https://github.com/handcut-sh/shinku) (`https://handcut-sh.github.io/shinku/`)
- [Tenon](https://github.com/handcut-sh/tenon) (`https://handcut-sh.github.io/tenon/`)

## Install in a Handcut product site

```json
{
  "dependencies": {
    "@handcut/site-kit": "github:handcut-sh/site-kit#main",
    "@tailwindcss/vite": "4.3.5",
    "astro": "7.5.1",
    "tailwindcss": "4.3.5"
  }
}
```

In `site/src/styles/global.css`, import the base system, enable Tailwind v4 source scanning for the kit, and override only your product's ink tokens:

```css
@import "@handcut/site-kit/styles/base.css";
@source "../../node_modules/@handcut/site-kit/src";

:root {
  --primary: #b81128;
  --primary-foreground: #ffffff;
  --link: #b81128;
  --dither: #d97a86;
}

@media (prefers-color-scheme: dark) {
  :root {
    --primary: #d91c36;
    --primary-foreground: #ffffff;
    --link: #ff6456;
    --dither: #9e1a2d;
  }
}
```

## Exports

- `@handcut/site-kit/styles/base.css` — Ruled `.page` frame, `+` crosshairs, Geist / Geist Mono typography, `.label`, `.shot`, dither utilities
- `@handcut/site-kit/components/{Header,Footer,Section,Download,Icon,Crop}.astro`
- `@handcut/site-kit/lib/products` — Central `PRODUCTS` catalog (`shinku`, `tenon`, ...) and `siblingProducts()`
- `@handcut/site-kit/lib/site` — `createSiteHelpers()` and `secondaryButton`
- `@handcut/site-kit/scripts/dither` — `initDither()` & `registerDitherScene()` (built-in: `edge`, `shinku-mark`, `tenon-mark`, `handcut-mark`)
- `@handcut/site-kit/scripts/download` — `initDownload({ repoSlug, files })` OS-aware GitHub release installer resolver

## Demo video encoding

```sh
scripts/encode-demo.sh recording.mp4 site/public/media/<product>-demo
```

Produces `<product>-demo.webm`, `<product>-demo.mp4`, and `<product>-demo-poster.jpg`.

## Adding a new product

Add an entry to `src/lib/products.ts` (and optionally a dither scene in `src/scripts/dither.ts`). The Handcut portal and sibling links in every product footer update once they run `bun update @handcut/site-kit`.

## License

[MIT](LICENSE)
