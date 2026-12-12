<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

> **ui-sdk Note**: Follow the `ui-sdk` skill and read `node_modules/@ui-sdk/react/docs/llms.txt` first; when building a new component, search `node_modules/@ui-sdk/react/docs/core.md` by heading and read `rendering.md` next to it.

# AGENTS.md — Lang's Blog

Use `npm` only (`package.json` owns versions and scripts).

## Verification

- Always run `npm run check` (`policy`, `node:test`, `next typegen && tsc --noEmit`, `eslint`) after code changes.
- Also run `npm run build` when modifying routes, `content-collections.ts`, or `next.config.mjs`.

## High-Trigger Gotchas (Not Covered by Lint/Policy)

- **Next.js 16 async & literals**: `params` and `searchParams` are `Promise`s (always `await`); `export const revalidate = 120` must stay a numeric literal.
- **Analytics allowlist**: Keep `ALLOWED_STATIC_PATHS` in `app/api/analytics/page-view/route.ts` synced when adding `<PageViewBeacon />` to new static pages.

## Boundaries

- ⚠️ **Ask first**: Adding dependencies or test frameworks; editing `components/ui/` primitive APIs or swapping `--base ui-sdk`; editing `patches/` or upgrading `@content-collections/core`; changing theme tokens, layout conventions, or routes.
- 🚫 **Never**: Hand-edit `.content-collections/`, `.next/`, or `node_modules/`; read, print, or commit `.env`; run `shadcn add --overwrite`.

## Pointers

- [Architecture Decisions](docs/adr.md) — **Read when editing** Home dual-surface (`ParticleScroll` / `HeroParticles`), root drawers/sticky layout, the 3 post lists (`home-recent-posts`, `topic-page-content`, `archive-list-expandable`), `patches/`, or analytics fallback.
- [README](README.md) — **Read for** deployment and environment variables.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
