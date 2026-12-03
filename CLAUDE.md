# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Thuraya's freelance portfolio. A rebuild of the old site in `C:\Thuraya Portfoilo` (kept separately; do not merge the two).

## Commands

Run app commands from `apps/web`, repo-wide ones from the root.

```bash
# apps/web
npm run dev            # dev server on http://localhost:4321 (bun run dev also works)
bunx astro check       # type/diagnostic check of .astro files (expect 0 errors)
bunx astro build       # static build -> apps/web/.vercel/output/static

# repo root
bunx biome lint        # lint (includes the no-raw-values plugin)
bunx biome lint --write
bun run check:tokens   # fails if .astro files use arbitrary Tailwind values like text-[..] / p-[..]
```

There is no test suite. Verify changes with `astro check`, `check:tokens` and a build.

## Stack

- Scaffolded with **Better-T-Stack**: bun workspace (`apps/web`, `packages/config`), Biome, vite-plus, Vercel deploy.
- **Astro 7**, static output (`output: "static"`, `@astrojs/vercel` adapter), `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`. Dev toolbar is disabled in `astro.config.mjs`.
- **Tailwind CSS v4**, CSS-first (`src/styles/global.css`, no `tailwind.config.js`), `@tailwindcss/typography`.
- **React 19** islands via `@astrojs/react`, **Motion** (`motion/react`) for animation.
- **shadcn/ui** (preset `b2D1Xjv9c`, style `base-luma`, Base UI). All components are installed in `src/components/ui/*.tsx`; icon library is lucide.
- Package manager is **bun**. `npm run …` works too.
- Path alias `@/*` → `apps/web/src/*` (set in `apps/web/tsconfig.json`).
- Astro 7 is newer than most training data: check `node_modules/astro` types/exports before using an API you are unsure about. Content collections use the content layer: `src/content.config.js` with `glob()` loaders from `astro/loaders`, `z` from `astro/zod`, `getCollection()` / `render()` from `astro:content`.

## Design system

Source of truth: `apps/web/src/styles/global.css`.

- **Theme**: warm cream background, deep red primary, amber accent, Poppins (sans, headings), Libre Baskerville (`font-serif`), IBM Plex Mono (`font-mono`), radius `0.375rem`, warm red-tinted shadows. The shadcn tokens (`--primary`, `--border`, …) are the user-supplied theme at the top of the file; light theme only (the `.dark` block exists but nothing switches to it).
- **Site colour names** are mapped onto that theme so every component follows it. The names are historical:
  - `forest-50…950` = the **red** primary family (`bg-brand`/`text-brand` = `--primary`)
  - `plum-*` / `text-plum` / `bg-plum` = the **amber** accent family (Hire me button, title full stops, focus rings)
  - `ink` (headings), `body` (paragraphs), `muted-ink` (meta), `line` (borders), `band` (grey sections), `bar` (dark header / CTA), `surface` (page background), `sand`, `mint`
  - Do NOT use `text-secondary` / `text-muted` for brand colour: under shadcn those are a pale surface and a grey background.
- **Type tokens**: `text-display`, `text-title` (page titles), `text-headline` (section headings), `text-lead`, `text-15`, `text-13`, `text-hero-code(-lg)`, `text-hero-word(-lg)`, `text-post-title`.
- **No raw values**: use tokens, not hex codes or arbitrary Tailwind values. If a size or colour is missing, add a token to `@theme` in `global.css` and use its class. Enforced by `bun run check:tokens` (.astro) and the Biome plugin `.biome/plugins/no-raw-values.grit` (JS/TS).
  - Exception: folder colours in `src/data/work.js` stay hex, because `Folder.jsx` needs a real colour when the page is rendered on the server.
- `.hire-btn` (the "Hire me!" pill with a corner fold, from Uiverse.io by ferlagher) and `prose-brand` (long-form text) are defined in `global.css`. Use `<HireButton />`, not hand-written markup.
- Scroll reveal: add `class="reveal"` (optional `style="--reveal-delay: 120ms"`); BaseLayout runs the observer and keeps content visible without JS or with reduced motion.

### Design rules the owner asked for

- No small uppercase letter-spaced labels/eyebrows above headings (the old SectionLabel is gone). Section headings are plain `h2`s (`text-headline font-extrabold text-ink`).
- No "Sample project" badges, no availability / "Freelance only" labels, no numbered steps (01/02/…).
- Page titles are lowercase with an accent full stop (`about.`, `work.`, `blog.`), except contact, which has none (`<PageTitle dot={false} />`).
- Freelance process: each icon sits beside its heading; no lines, no numbers.
- No custom cursor effects (both cursor experiments were removed on request).
- Icons are Lucide outline icons in `components/shared/Icon.astro` (GitHub/LinkedIn are the official brand marks).
- Before building anything new, show the user how the component looks first.

## Structure

All paths below are in `apps/web/src/`.

- `layouts/BaseLayout.astro`: `<head>`/SEO, skip link, `<main>`, reveal script. It has named slots `header` and `footer`; every page passes them in:
  ```astro
  <BaseLayout title="about">
    <Header slot="header" />
    …
    <Footer slot="footer" />
  </BaseLayout>
  ```
- `components/layout/Header.astro` composes `layout/header/{SiteLogo,MainNav,SocialLinks,MenuToggle,MobileMenu}.astro`.
- `components/layout/Footer.astro` composes `layout/footer/{BackToTop,Copyright,FooterNav}.astro`.
- `lib/nav.js`: shared nav helpers (`isActivePath`, `socialLinks`, `externalAttrs`).
- `components/shared/`: `Button`, `HireButton`, `CallToAction`, `Container`, `Icon`, `Monogram`, `PageTitle`, `Tag`. Every component accepts `class`.
- Page sections: `components/home/`, `components/about/`, `components/blog/`, `components/contact/`, `components/work-pages/` (ProjectNav, WorkThumb).
- Work section (React): `components/work/WorkSection.jsx` = `ui/RubberSegment.jsx` filter + one `ui/Folder.jsx` (React Bits) per category, rendered with `client:visible`.
- Pages: `index`, `about`, `work/index` + `work/[slug]`, `blog/index` + `blog/[slug]`, `contact`, `404`, `rss.xml.js`.

## Content

- Personal details, nav links, socials: `src/data/site.js`. Skills, services, process, experience: `src/data/*.js`. Work folders (categories, colours, project list): `src/data/work.js` (slugs must match `src/content/work/*.md`). Placeholder content is marked `PLACEHOLDER`.
- Projects: one Markdown file per project in `src/content/work/` (file name = slug). Blog posts: `src/content/blog/*.mdx`. Schemas: `src/content.config.js`.
- The contact form opens the visitor's email app (mailto). Nothing is sent to a server.
- The owner is a **freelance-only** frontend developer from **Benghazi, Libya**. Never mention jobs, full-time roles or employment.

## Gotchas

- `astro check` treats `.astro` frontmatter as strict TypeScript: don't index an object with a prop (`map[prop]` → `new Map(Object.entries(map)).get(prop)` or `.find()`), and give arrow-function params defaults (`(p = "") =>`).
- Tailwind only sees full class names: never build classes like `` `bg-${x}` ``; map to literal strings.
- `bunx biome lint --write`'s class sorter can strip spaces in template-literal class strings (`` `a${x ? ' b' : ''}` ``). Prefer `cond ? "a b" : "a"`, and re-check after running it.
- Biome cannot see template usage in `.astro` files, so "unused import" warnings there are false alarms.
- Windows: Vercel adapter builds need symlink permission (enable Developer Mode) when using server output; static output builds fine. Don't rewrite files with PowerShell `Set-Content -Encoding utf8` (adds a BOM).
- The `.agents/skills/shadcn` skill was flagged by Socket ("gptAnomaly") at install; review before relying on it.
