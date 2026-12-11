# Business Rules & Configuration Map

> 本文档存放从根目录 [AGENTS.md](../AGENTS.md) 拆出的项目目标、业务规则、数据约束与配置文件索引。

## 1. 项目目标

中文个人技术博客（Lang's Blog），追求克制的双底色排版与阅读体验。博文以 Markdown 存放在 `content/blogs/*.md`，由 Content Collections 编译为 MDX 并通过 Next.js App Router 静态生成。

## 2. 先读哪里（核心配置索引）

| 要修改的内容 | 目标文件 |
|---|---|
| 颜色、主题令牌、Header 高度（`--site-header-height`） | `app/globals.css` |
| 站名、SEO、打赏文案、收款码、作品条目 | `lib/config.ts` |
| 顶栏与页脚导航链接 | `lib/site-nav.ts` |
| 栏目介绍文案 | `lib/blog-sections.ts` |
| 博文正文排版 class | `lib/blog-article-prose.ts` |

## 3. 博文内容与 Schema 规则

- **存放路径**：新文章放在 `content/blogs/<slug>.md`。
- **分类枚举**：`category` 只能是 `ops`、`ai`、`notes`。
- **标签解析**：统一使用 `lib/blog-tags.ts` 的 `parseKeywords`。
- **预留字段**：`featured` 虽在 schema 中，但界面不读取，不要依赖它开发功能。
- **代码围栏**：Markdown 代码块语言标识统一用小写。

## 4. 列表行与日期格式化

- **三处列表各自独立**：首页（`components/home/home-recent-posts.tsx`）、分类页（`components/topic/topic-page-content.tsx`）、归档页（`components/archive/archive-list-expandable.tsx`）的 hover 反色行结构不完全相同，改动交互时需联动检查，但**不要合并成一个万能行组件**。
- **摘要复用**：文章行内摘要共用 `components/blog/post-list-inline-summary.tsx`。
- **防时区水合不一致**：日期格式化只能使用 `lib/format-date.ts`（已固定按 ISO 前缀 / `Asia/Shanghai` 解析并防 `NaN`），禁止在组件内自行 `new Date().toLocaleDateString(...)`。

## 5. 作品展示与锚点路由

- **作品数据**：条目维护在 `siteConfig.works`（`lib/config.ts`），截图随主题切换 `image.light` / `image.dark`。
- **详情页生成规则**：仅当作品项的 `moreHref` 为 `/products/[slug]` 时才生成对应详情页。
- **首页锚点**：顶栏「文章」「作品」分别链到 `/#articles` 与 `/#works`，使用 `SITE_HEADER_OFFSET.anchorScrollMargin`。

## 6. 统计接口、密钥与 Giscus 评论

- **服务端密钥与降级**：`SUPABASE_SERVICE_ROLE_KEY`、`GITHUB_TOKEN` 仅限服务端使用。未配置或查询失败时返回空数据 / `null` 或 `ok: false`，不能阻塞构建，不能把数据库故障误缓存为 `0`，严禁传入客户端。
- **埋点接口白名单**：`/api/analytics/page-view` 仅放行有效的 `blog.slug` 与 `ALLOWED_STATIC_PATHS`（新增需要统计的静态页时须同步更新白名单）。
- **游标分页**：`/api/analytics/site-trends` 使用 `(created_at, id)` 游标分页。
- **Giscus 成对主题与刷新**：修改 Giscus 样式需同步更新 `public/giscus/site-light.css` 与 `public/giscus/site-dark.css`，保持 `html, body` 与 `--color-canvas-default` 为与站点 `--background` 一致的实色（防止跨域 iframe 与 `color-scheme` 产生色差）；`components/comments.tsx` 须保留 `<Giscus key={pathname} />` 以在软导航切换博文时刷新评论区；不要移除 `next.config.mjs` 中 `/giscus/*` 的 CORS 响应头。
