# Thuraya: portfolio

My personal site as a freelance frontend developer: home, about, work (case studies), blog and contact.
Built with Astro, Tailwind and a few React components.

Live: not deployed yet (set this to the Vercel URL after the first deploy).

## How do I run it?

You need [Bun](https://bun.sh) 1.4 or newer and Git.

```bash
git clone https://github.com/thurayaalbarasi/thuraya-portfolio-v2.git
cd thuraya-portfolio-v2
bun install
bun run dev
```

Open http://localhost:4321.

Before you open a pull request, run the same checks CI runs:

```bash
bun run check-types   # Astro and TypeScript, 0 errors expected
bun run lint          # Vite+ lint, 0 errors expected
bun run build         # builds every page into apps/web/dist
```

## What does it need?

No secrets. The only environment variable is `NODE_ENV`, declared in `apps/web/.env.schema`
and set for you by Astro. There is no `.env` file to create.

Your own details (name, links, domain) live in `apps/web/src/data/site.js`.
Case studies are in `apps/web/src/content/work/`, posts in `apps/web/src/content/blog/`.

## How does it deploy?

1. Work on a branch and open a pull request into `main`.
2. CI (`.github/workflows/ci.yml`) runs typecheck, lint and build. A red check blocks the merge.
3. Vercel builds a preview URL for the pull request. Open it on a phone.
4. Merge into `main`. Vercel redeploys the live site by itself.
5. Open the live URL and smoke test every page.

## Project layout

```
apps/web/                 the Astro site
  src/pages/              one file per page
  src/components/         layout, home, about, blog, contact, shared and ui parts
  src/content/            work case studies and blog posts (Markdown and MDX)
  src/data/site.js        name, links, domain
packages/config/          shared TypeScript config
.github/workflows/ci.yml  checks on every pull request
HANDOFF.md                accounts, logins and who to call
```
