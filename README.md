# Jota — Landing Page

The marketing site for [Jota](https://github.com/Jota-Music/jota), a self-hosted music streaming app. Built with **Astro 7**, **Tailwind CSS v4**, and **Lucide icons**.

## Stack

- **Framework**: Astro 7 (static output, zero JS by default)
- **Styling**: Tailwind CSS v4 via `@tailwindcss/vite`
- **Icons**: `lucide-astro`
- **Type-check**: `@astrojs/check` (strict)
- **Package manager**: Bun

## Commands

```bash
# install deps
bun install

# dev server (background)
bun run dev

# stop/manage dev server
bun run dev:stop
bun run dev:status
bun run dev:logs

# type-check
bun run check

# production build (renders story images, then static build)
bun run build

# preview build locally
bun run preview
```

## Project Structure

```
web/
├── public/
│   ├── favicon.ico
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── stories-en.png          # generated story image (1080×1920)
│   ├── stories-es.png          # generated story image (1080×1920)
│   └── img/
│       ├── banner.png          # og:image (1280×640)
│       ├── screenshot-home.png
│       ├── screenshot-rooms.png
│       └── screenshot-search.png
├── scripts/
│   └── generate-stories.mjs    # renders stories-{en,es}.png from the copy
├── src/
│   ├── i18n/
│   │   ├── index.ts            # locale detection + t()
│   │   ├── Phrase.astro        # <Phrase id> component
│   │   └── landing/
│   │       ├── en.ts               # English copy
│   │       ├── es.ts               # Spanish copy
│   │       └── schema.ts           # shared phrase contract
│   ├── layouts/
│   │   ├── Layout.astro        # root HTML, meta, fonts
│   │   ├── Backdrop.astro      # ambient glow and rising dust
│   │   └── Landing.astro       # landing shell (nav, sections, footer)
│   ├── pages/
│   │   ├── index.astro         # landing (en)
│   │   ├── stories.astro       # share page (en)
│   │   └── es/
│   │       ├── index.astro     # landing (es)
│   │       └── stories.astro   # share page (es)
│   ├── sections/
│   │   ├── Nav.astro           # floating pill
│   │   ├── Hero.astro          # split headline + promise badges
│   │   ├── Features.astro      # bento grid (10 cards + 10 chips)
│   │   ├── Tour.astro          # 3 annotated screenshots + relay panel
│   │   ├── Selfhost.astro      # backup file, autosave, session pass
│   │   ├── Download.astro      # 4 platforms + artifacts
│   │   ├── Stories.astro       # story image + copy-link steps
│   │   ├── FAQ.astro           # question list
│   │   ├── Lang.astro          # language switcher
│   │   └── Footer.astro        # statement + links
│   └── styles/
│       └── global.css          # @import tailwind + tokens.css
├── tokens.css                  # Hallmark token export (@theme)
├── astro.config.mjs
├── tsconfig.json
└── package.json
```

## Design System

Tokens live in `tokens.css` (exported by [Hallmark](https://github.com/your-org/hallmark)):

| Token | Value | Role |
|-------|-------|------|
| `--color-paper` | `#09090b` | page background |
| `--color-surface` | `#18181b` | cards, panels |
| `--color-raised` | `#27272a` | hover/active surfaces |
| `--color-ink` | `#fafafa` | primary text |
| `--color-muted` | `#a1a1aa` | secondary text |
| `--color-dim` | `#8f8f99` | tertiary text |
| `--color-accent` | `#ff6dd6` | CTA, links, highlights |
| `--color-accent-ink` | `#000000` | text on accent |

Typography: **system sans** (inherited from the Jota app — no webfont).

## Sections (in DOM order)

1. **Nav** — floating pill, links to sections + GitHub
2. **Hero** — headline, subhead, 4 badges (No cloud required / No tracking / No subscriptions / Open source), dual CTA
3. **Features** — bento grid with 10 feature cards + 10 inline chips
4. **Tour** — three annotated screenshots + relay panel + sticky CTA rail
5. **Self-hosted** — library as a JSON file, autosave / autoimport, optional session pass
6. **Download** — platform matrix (Linux, Android, Windows, macOS) with artifacts + unsigned note
7. **Stories** — generated story image + copy-link / download steps
8. **FAQ** — common questions pulled from the app's docs
9. **Footer** — statement + GitHub / Releases / Relay / WARP links

## Deployment

Static output in `dist/`. Deploy to any static host (Cloudflare Pages, GitHub Pages, Netlify, Vercel).

```bash
bun run build
# upload dist/ to your host
```

Add `site` to `astro.config.mjs` if you need absolute URLs for `og:image` / sitemap:

```js
export default defineConfig({
  site: 'https://jota.music', // your domain
  // ...
});
```

## License

GPL-3.0 — same as the Jota app. See [LICENSE](../LICENSE) in the monorepo root.