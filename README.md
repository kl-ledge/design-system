# Ledge design system

Ledge's design system as a **reference base**: copy the files you need, don't install it. It is extracted from Ledge (kl-ledge/ledge v0.73.0), which stays the source of truth.

- Default look: Ledge "Atelier", palette Établi.
- 7 palettes, plus the legacy "base" theme.
- A brand layer (logo, provider logos, mascots).

Docs site: https://kl-ledge.github.io/design-system/

## How to copy

1. Copy `tokens/` and import `base.css` in your app: it imports `tokens.css` and `theme-base.css` (drop that second import if you skip the legacy theme).
2. Link the Geist font (the docs site `index.html` shows the `<link>`).
3. For each component you want, copy its `.tsx` and its `.css` together from `src/core/primitives/` or `src/core/patterns/`.
4. `src/core/skin.ts` and `src/core/accent.ts` are optional: they switch palette and accent at runtime.
5. The brand layer (`src/brand/`) needs `src/core/motion.ts` as well.

Only `react` and `react-dom` are needed.

## Folder map

- `tokens/`: CSS variables, base styles, legacy theme.
- `src/core/primitives/`: small components (Button, ...).
- `src/core/patterns/`: composed components (ListRow, ...).
- `src/brand/`: logo, provider logos, bots and mascots.
- `site/`: the Vite docs site (live demos, props, copyable source).

## Local development

```
pnpm install
pnpm dev        # docs site
pnpm test
pnpm typecheck
pnpm build      # writes dist/, base path /design-system/ (override with DS_BASE)
```

## Licence

MIT, see [LICENSE](LICENSE). The provider logo paths in `src/brand/providers.ts` come from lobehub/lobe-icons (MIT); see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) and keep that notice when you copy them.
