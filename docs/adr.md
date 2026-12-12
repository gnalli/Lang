# Architecture Decisions (ADR)

> Irreducible taste rules, non-obvious rendering pitfalls ("why"), and external ops boundaries not enforced by ESLint or `scripts/check-repo-policy.mjs`.

## 1. Visual Taste & Component Boundaries

- **Home dual-surface alternation**: Alternate only `bg-background` and `bg-foreground` bands (no third surface); place the surface color on the outer wrapper around `ParticleScroll` so content is masked rather than flashing unstyled background.
- **Keep the 3 post lists independent**: `home-recent-posts.tsx`, `topic-page-content.tsx`, and `archive-list-expandable.tsx` differ intentionally in hover inversion and grid layout — check all three when changing post row behavior, but do **not** merge them into one generic component.
- **Delayed abstraction**: Only extract shared JSX into `components/` or `lib/` on the second synced occurrence; do not modify `components/ui/` public primitive APIs for one-off styling.
- **Reserved frontmatter**: `featured` exists in `content-collections.ts` for future use and is intentionally unread in the UI.
- **Header single source**: `--site-header-height` lives in `app/globals.css` (`header-surface.tsx` uses `h-(--site-header-height)`); keep header icons/links evenly spaced without circular borders.

## 2. WebGL & Layout Traps

- **`ParticleScroll` (`components/home/particle-scroll.tsx`)**:
  - Output `<canvas>` must remain an `absolute` sibling tracked via `rect.top` inside an `overflow-x-clip` wrapper — **never `fixed`** (compositor scrolling outruns main-thread updates and reveals the card background underneath).
  - The DOM rasterizer supports background, border, text, image boxes, and stroke icons only; hover capture is skipped while hovered, and `lastScroll`/`scrollSmooth`/`lag` must reset on viewport re-entry or `visibilitychange`.
  - Release GPU resources, abort pending image listeners, and clear `maskImage` on unmount or `webglcontextlost`.
- **`HeroParticles` (`components/home/hero-particles.tsx`)**:
  - Reads `--hero-petal` / `--hero-pollen` at runtime and guards `rect.width > 0 && rect.height > 0` before raycasting against pointer coordinates (avoiding `NaN`).
- **Full-document root wrappers**: Never wrap the page scroll root in `overflow-hidden` or CSS `scale` (such as `DrawerOutlet` backdrop scaling) — it breaks `position: sticky` on Header/TOC, detaches `position: fixed` descendants, and shifts `scrollY`.

## 3. Patches, Analytics Fallback & Precedence

- **`patches/` (`patch-package`)**: Patches `@content-collections/core` via `postinstall` for 0-CPU container fallback; inspect and verify the patch before upgrading that package.
- **Analytics & secrets degradation**: Server fetches using `SUPABASE_SERVICE_ROLE_KEY` or `GITHUB_TOKEN` must degrade to empty/`null` or `ok: false` without failing builds and without caching DB errors as `0`.
- **Doc precedence**: Repo `AGENTS.md` / `docs/adr.md` > bundled package docs (`node_modules/next/dist/docs/`, `node_modules/@ui-sdk/react/docs/`) > `.agents/skills/` (`ui-sdk`, `shadcn`) > Context7 MCP.
