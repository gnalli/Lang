# Lang

> [中文](./README.md) | **English**

Personal technical blog built with Next.js 16 (App Router), React 19, Content Collections, Tailwind CSS v4, and shadcn/ui (`--base ui-sdk`). Local Markdown posts compile into static pages at build time with full-text search, a multi-page command palette, WebGL particle effects, and optional Supabase analytics.

## Features

- **Dual-Surface Reading & Motion**: Alternating light/ink bands on the home page, a lazily loaded Three.js particle hero, and a native WebGL2 scroll-reveal shader (`ParticleScroll`).
- **Full MDX Pipeline**: Content Collections with Zod frontmatter validation, Shiki (`rehype-pretty-code`) syntax highlighting, heading slugs, GFM tables, code copy buttons with toast feedback, and a native top-layer image lightbox.
- **Fumadocs-Style TOC & Sidebar**: Progressive heading expansion on scroll for desktop, an auto-measured drawer for mobile, plus scroll-to-top, raw Markdown copy, and a donation popover in the sidebar.
- **Multi-Page Command Palette & Trends Drawer**: Full-text search powered by MiniSearch and `@ui-sdk/react/command` (`⌘K` / `Ctrl+K`) with nested "Switch Theme" and "Jump to Section" pages, a 14-day PV/UV trends drawer (`⌘.` / `Ctrl+.`) with iOS-style `DrawerOutlet` backdrop scaling, and top-layer `Toast` notifications.
- **Routes, SEO & Comments**: Dedicated routes for Ops (`/ops`), AI (`/ai`), Notes (`/notes`), Archive (`/archive`), About (`/about`), blog posts (`/blog/[slug]`), and internal product showcases (`/products/[slug]`), alongside RSS/Atom feeds, Sitemap, Manifest, JSON-LD, and paired light/dark Giscus themes.

## Installation

Requires **Node.js 22+** and **npm** (this repository uses `package-lock.json` and `patch-package`, so always run `npm`).

```sh
git clone https://github.com/gnalli/Lang.git
cd Lang
npm install
```

Optionally copy [`.env.example`](https://github.com/gnalli/Lang/blob/main/.env.example) to `.env` if you want Supabase view analytics or higher GitHub API rate limits (the app builds and runs cleanly without `.env`):

```sh
cp .env.example .env
npm run dev
```

The development server runs at `http://localhost:3000` with Turbopack.

## Usage

Run checks, format code, or build the static site with npm scripts:

```sh
npm run dev       # Start local dev server (Turbopack)
npm run typecheck # Run TypeScript check (tsc --noEmit)
npm run lint      # Run ESLint
npm run build     # Build production bundle and prerender all posts
npm run start     # Serve the production build
npm run format    # Format TypeScript files with Prettier
npm run analyze   # Inspect bundle sizes (ANALYZE=true)
```

Create a Markdown file under `content/blogs/` to publish a post, such as `content/blogs/hello-world.md`:

```mdx
---
title: Example Post
date: 2026-12-11
category: ai
summary: A concise one-line summary.
keywords: Next.js, UI SDK
---

Write standard GFM Markdown, fenced code blocks, and embedded MDX components:

<Tweet id="1800000000000000000" />

<GitHubRepo owner="gnalli" repo="Lang" />
```

## Content & MDX

Content Collections validates frontmatter and compiles MDX during development and builds via [`content-collections.ts`](https://github.com/gnalli/Lang/blob/main/content-collections.ts) (`remark-gfm`, `rehypeNormalizeCodeLanguage`, `rehype-pretty-code` + Shiki, `rehype-slug`):

| Field | Required | Description |
|---|---|---|
| `title` | Yes | Post title |
| `date` | Yes | Publication date |
| `updated` | No | Last updated date |
| `category` | No | `ops`, `ai`, or `notes` (defaults to `notes`) |
| `summary` | No | Summary for post lists and SEO metadata |
| `keywords` | No | Comma-separated tags |
| `featured` | No | Reserved schema field (not read by the UI) |

Use lowercase language identifiers on fenced code blocks (such as `sh`, `ts`, `yaml`) for consistent Shiki highlighting. `<Tweet />` uses `react-tweet` with server caching, and `<GitHubRepo />` fetches repository metadata from the GitHub API.

## Site Config & Fonts

Core site metadata and styling conventions live in a few focused modules:

- **Site & Works Config**: [`lib/config.ts`](https://github.com/gnalli/Lang/blob/main/lib/config.ts) holds site title, author info, SEO metadata, social links, donation copy/QR image paths (`public/`), and `works` entries (with `image.light` / `image.dark` variants; detail pages are generated only when `moreHref` matches `/products/[slug]`).
- **Navigation & Theme Tokens**: [`lib/site-nav.ts`](https://github.com/gnalli/Lang/blob/main/lib/site-nav.ts) defines header and footer links. [`app/globals.css`](https://github.com/gnalli/Lang/blob/main/app/globals.css) declares `@layer ui-sdk;` first alongside light/dark semantic tokens and `--site-header-height`. Paired Giscus stylesheets live in [`public/giscus/`](https://github.com/gnalli/Lang/tree/main/public/giscus).
- **Font Subsetting**: Body font slices (LXGW WenKai GB2312 subset) are stored as static WOFF2 files under `public/fonts/wenkai/`. After adding uncommon characters, run `npm run build` followed by `python3 scripts/subset-wenkai.py` (requires `fonttools` and `brotli`).
- **Dependency Patches**: `patches/` applies a `postinstall` patch to `@content-collections/core` via `patch-package` as a 0-CPU fallback for constrained container builds.

## Environment Variables & Analytics (Optional)

All environment variables are optional; missing credentials or database errors degrade gracefully without failing builds:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` in dev (no trailing slash) or production root URL for canonical URLs and JSON-LD |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase `service_role` key (server-only; **never** prefix with `NEXT_PUBLIC_`) |
| `GITHUB_TOKEN` | Optional token to raise GitHub API rate limits for `<GitHubRepo />` (server-only) |

To enable view counts and the 14-day site trends drawer, run [`data/supabase_analytics_full_migration.sql`](https://github.com/gnalli/Lang/blob/main/data/supabase_analytics_full_migration.sql) in your Supabase SQL Editor and add the Supabase URL and service-role key to `.env`. `/api/analytics/page-view` validates slugs against `allBlogs` and `ALLOWED_STATIC_PATHS` with built-in visitor deduplication.

## Project Structure & CI

```text
├── app/                     # App Router pages and API routes (not-found, RSS/Atom, Sitemap)
├── components/              # Feature components and shadcn/ui (--base ui-sdk) primitives
├── content/blogs/           # Markdown blog posts
├── data/                    # Supabase analytics SQL migration
├── docs/                    # Architecture decisions and business rules
├── lib/                     # Site config, search index, TOC extraction, formatting, server helpers
├── patches/                 # patch-package patches
├── public/                  # Static assets, font slices, and Giscus theme CSS
├── scripts/                 # Font subsetting script (subset-wenkai.py)
└── content-collections.ts   # Content Collections schema and MDX pipeline
```

The GitHub Actions workflow [`.github/workflows/ci.yml`](https://github.com/gnalli/Lang/blob/main/.github/workflows/ci.yml) runs `npm ci`, `npm run typecheck`, `npm run lint`, and `npm run build` on every push and pull request.

## Related Docs

- [AGENTS.md](https://github.com/gnalli/Lang/blob/main/AGENTS.md) — Agent boundaries, runtime lock, repo gotchas, and verification workflow
- [Architecture Decisions](https://github.com/gnalli/Lang/blob/main/docs/decisions.md) — RSC/Client boundaries, header offsets, WebGL architecture, and doc precedence
- [Business Rules & Config](https://github.com/gnalli/Lang/blob/main/docs/business-rules.md) — Post schema, list row rules, works routing, and analytics allowlist

## Related Work

- [Next.js](https://nextjs.org/) — React framework and App Router static site generation
- [Content Collections](https://www.content-collections.dev/) — Type-safe local content compiler and collection layer
- [UI SDK](https://ui-sdk.dev/) & [shadcn/ui](https://ui.shadcn.com/) — Headless UI behaviors and styled component templates
- [Tailwind CSS](https://tailwindcss.com/) — Utility-first CSS v4 framework
- [Shiki](https://shiki.style/) & [MiniSearch](https://lucaong.github.io/minisearch/) — Syntax highlighting and client-side full-text search
- [Motion](https://motion.dev/) & [Giscus](https://giscus.app/) — Animation primitives and GitHub Discussions comments

## License

Personal blog repository (no separate license file included).
