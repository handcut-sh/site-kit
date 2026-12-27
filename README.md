# @handcut/site-kit

Shared Astro + Tailwind v4 design system, components, Bayer 8×8 interactive dither engine, media encoding script, and product catalog for [Handcut](https://github.com/handcut-sh) sites.

## Usage in a Handcut product site

```json
{
  "dependencies": {
    "@handcut/site-kit": "github:handcut-sh/site-kit#main"
  }
}
```

Import `@handcut/site-kit/styles/base.css` and override only the three product ink tokens (`--primary`, `--link`, `--dither`) in light and dark mode.

## Adding a new product

Add an entry to `src/lib/products.ts` — the Handcut portal (`handcut-sh.github.io`) and cross-links in every product's footer update automatically.
