<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

> **ui-sdk Note**: When `@ui-sdk/*` is installed or when using `ui-sdk`, follow the installed `ui-sdk` skill and read `node_modules/@ui-sdk/react/docs/llms.txt` first; when building a new component, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

# AGENTS.md — Lang's Blog

Chinese personal technical blog (Next.js App Router + MDX static generation). If code and docs diverge, treat code as the source of truth and update the matching doc.

## Runtime & Package Manager

- **Runtime**: Next.js 16.5 (App Router), React 19.3, TypeScript 5, Tailwind CSS v4, Content Collections, shadcn/ui (`--base ui-sdk`)
- **Package Manager**: **npm** only (never use pnpm / yarn / bun or generate their lockfiles)

## Commands

- `npm run dev` — Start local dev server (`next dev --turbopack`)
- `npm run typecheck` — TypeScript check (`next typegen && tsc --noEmit`)
- `npm run lint` — ESLint check
- `npm run build` — Production build and prerender all posts
- `npm run format` — Prettier format (`**/*.{ts,tsx}`)
- `npm run analyze` — Bundle size analysis (`ANALYZE=true next build --webpack`)

## Testing

- **Required checks**: Always run `npm run typecheck && npm run lint` after code changes.
- **Full build**: Also run `npm run build` when modifying routes, the content pipeline, or `next.config.mjs`.
- **Visual & interaction**: Verify light/dark themes and mobile/desktop layouts for UI changes; on Header/Hero edits, confirm no top/bottom gaps and that sticky TOC and heading anchors are not obscured by the header.
- **No test framework**: Only add targeted unit cases if a pure helper (`parseKeywords`, `extractToc`, `formatDate`) regresses.

## Gotchas

- **Next.js 16 async & literals**: `params` and `searchParams` are `Promise`s (always `await`); `export const revalidate = 120` must be a literal, never a constant reference.
- **Header height & offsets**: `--site-header-height` lives in `app/globals.css` (`header-surface.tsx` uses `h-(--site-header-height)`); offsets, anchors, sticky TOC, and 404 height must use `SITE_HEADER_OFFSET` from `lib/site-header-offset.ts`.
- **Lazy client boundaries**: Keep `hero-particles.tsx` (`three`), `header-command-dialog.tsx`, and `header-analytics-drawer.tsx` behind `next/dynamic({ ssr: false })`; keep `agentation` in `app/layout.tsx` dynamically imported only when `NODE_ENV === "development"`.
- **Styling & motion**: Use `cn()`, semantic color tokens (`bg-background`, `text-muted-foreground`, `border-border`), and `motion/react` respecting `useReducedMotion()` / `motion-reduce:`.
- **Dependency patches**: `patches/` holds the `patch-package` patch for `@content-collections/core` (`postinstall`); verify the patch before upgrading it.
- **Third-party & server secrets**: Keep `<Giscus key={pathname} />` and `/giscus/*` CORS headers intact; `SUPABASE_SERVICE_ROLE_KEY` and `GITHUB_TOKEN` are server-only and must degrade to empty/`null` or `ok: false` on failure (never cache DB errors as `0`).

## Boundaries

- ✅ **Always**: Default to Server Components (`"use client"` only on interactive leaves); read bundled `node_modules` docs and relevant `docs/` files before editing; keep docs synced with code.
- ⚠️ **Ask first**: Adding dependencies, test frameworks, Biome, or Husky; changing `components/ui/` primitive APIs or swapping the underlying base; editing `patches/` or upgrading patched packages; changing visual tokens/layout conventions or route structure.
- 🚫 **Never**: Hand-edit `.content-collections/`, `.next/`, or `node_modules/`; read, print, or commit `.env`; run `shadcn add --overwrite`; update only light tokens without `.dark` or only one Giscus theme (`public/giscus/site-light.css` & `site-dark.css`); hardcode `bg-zinc-500`, manual `dark:` colors, or `scroll-mt-20` magic numbers.

## Docs & References

- [Architecture Decisions](docs/decisions.md) — **Read when editing** Header/Footer/layouts, Home dual-surface or WebGL (`hero-particles` / `ParticleScroll`), `patches/`, or resolving skill/doc precedence
- [Business Rules & Config](docs/business-rules.md) — **Read when editing** `content/blogs/`, post list rows, `lib/format-date.ts`, `siteConfig.works`, `/api/analytics/*`, or Giscus
- [README](README.md) — **Read for** deployment and environment variables

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
