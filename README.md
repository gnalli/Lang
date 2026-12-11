# Lang

> **中文** | [English](./README.en.md)

基于 Next.js 16（App Router）、React 19、Content Collections、Tailwind CSS v4 与 shadcn/ui（`--base ui-sdk`）构建的中文个人技术博客。本地 Markdown 文章在构建期编译为静态页面，支持全文搜索、多级命令面板、WebGL 粒子动效与可选的 Supabase 阅读统计。

## 功能特性

- **双底色阅读体验与动效**：首页双底色交替布局、按需懒加载的 Three.js 粒子 Hero，以及原生 WebGL2 滚动沙化特效（`ParticleScroll`）。
- **完整博文流水线**：基于 Content Collections 与 Zod 校验的 Markdown/MDX 编译，内置 Shiki（`rehype-pretty-code`）高亮、标题锚点、GFM 表格、代码块复制与图片原生灯箱预览。
- **Fumadocs 风格目录与侧栏**：桌面端随滚动渐进展开子标题，移动端提供自适应宽度抽屉（`Drawer`）；侧栏集成回到顶部、复制 Markdown 原文与打赏弹层。
- **多级命令面板与趋势抽屉**：基于 MiniSearch 与 `@ui-sdk/react/command` 的站内全文检索（`⌘K` / `Ctrl+K`），内置「切换主题」与「直达栏目」二级子页；近 14 日全站 PV/UV 趋势抽屉（`⌘.` / `Ctrl+.`）支持 `DrawerOutlet` 背景联动缩放；全站配备原生 Top Layer `Toast` 提示。
- **路由、SEO 与评论**：涵盖运维（`/ops`）、AI（`/ai`）、随记（`/notes`）、归档（`/archive`）、关于（`/about`）、博文详情（`/blog/[slug]`）与站内作品详情（`/products/[slug]`），自动生成 RSS/Atom、Sitemap、Manifest 与 JSON-LD，集成自定义双色主题的 Giscus 评论。

## 安装与启动

需要 **Node.js 22+** 与 **npm**（仓库通过 `package-lock.json` 与 `patch-package` 管理依赖，请统一使用 `npm`）。

```sh
git clone https://github.com/gnalli/Lang.git
cd Lang
npm install
```

如需启用阅读统计或提高 GitHub 仓库卡片 API 限额，可按 [`.env.example`](https://github.com/gnalli/Lang/blob/main/.env.example) 在根目录创建 `.env`（默认未配置时也能正常构建与运行）：

```sh
cp .env.example .env
npm run dev
```

开发服务启动在 `http://localhost:3000`（Turbopack）。

## 使用方式

日常开发、代码校验与构建命令如下：

```sh
npm run dev       # 启动本地开发服务（Turbopack）
npm run typecheck # TypeScript 类型检查（tsc --noEmit）
npm run lint      # ESLint 检查
npm run build     # 生产构建并预渲染全部博文
npm run start     # 启动生产构建服务
npm run format    # Prettier 格式化（**/*.{ts,tsx}）
npm run analyze   # 构建并生成产物体积报告（ANALYZE=true）
```

在 `content/blogs/` 下新建 Markdown 文件即可发布文章，例如 `content/blogs/hello-world.md`：

```mdx
---
title: 示例文章
date: 2026-12-11
category: ai
summary: 一句话摘要。
keywords: Next.js, UI SDK
---

正文支持标准 GFM 语法、代码块高亮以及内嵌 MDX 组件：

<Tweet id="1800000000000000000" />

<GitHubRepo owner="gnalli" repo="Lang" />
```

## 内容与 MDX

Content Collections 在开发和构建期通过 [`content-collections.ts`](https://github.com/gnalli/Lang/blob/main/content-collections.ts) 校验 frontmatter 并编译 MDX（`remark-gfm`、`rehypeNormalizeCodeLanguage`、`rehype-pretty-code` + Shiki、`rehype-slug`）：

| 字段 | 必填 | 说明 |
|---|---|---|
| `title` | 是 | 文章标题 |
| `date` | 是 | 发布日期 |
| `updated` | 否 | 更新日期 |
| `category` | 否 | `ops`、`ai` 或 `notes`，省略时默认为 `notes` |
| `summary` | 否 | 列表与 SEO 摘要 |
| `keywords` | 否 | 标签，使用逗号分隔 |
| `featured` | 否 | Schema 预留字段，当前界面不读取 |

围栏代码块请使用小写语言标识（如 `sh`、`ts`、`yaml`），以便 `rehype-pretty-code` 正确渲染语言标签与语法高亮。`<Tweet />` 基于 `react-tweet` 服务端缓存拉取；`<GitHubRepo />` 调用 GitHub API 展示仓库信息。

## 站点配置与字体

站点的核心元数据与资源约定集中在以下位置：

- **站点与作品配置**：[`lib/config.ts`](https://github.com/gnalli/Lang/blob/main/lib/config.ts) 维护站名、作者、SEO、社交外链、打赏文案/收款码（图片放在 `public/`）以及首页作品列表 `works`（支持 `image.light` / `image.dark`；仅当 `moreHref` 为 `/products/[slug]` 时生成详情页）。
- **导航与主题令牌**：[`lib/site-nav.ts`](https://github.com/gnalli/Lang/blob/main/lib/site-nav.ts) 管理顶栏与页脚链接；[`app/globals.css`](https://github.com/gnalli/Lang/blob/main/app/globals.css) 首行声明 `@layer ui-sdk;` 并定义明暗语义色板与 `--site-header-height`；[`public/giscus/`](https://github.com/gnalli/Lang/tree/main/public/giscus) 维护成对的浅/深色 Giscus 主题。
- **字体分片**：正文字体（霞鹜文楷 GB2312 子集）按 `unicode-range` 切分为静态 WOFF2 存放在 `public/fonts/wenkai/`。新增生僻字需要重分片时，在 `npm run build` 后执行 `python3 scripts/subset-wenkai.py`（需本地安装 `fonttools` 与 `brotli`）。
- **依赖补丁**：`patches/` 中的 `@content-collections/core` 补丁在 `postinstall` 时自动应用，用于兜底受限容器环境返回 0-CPU 导致构建并发限制报错的问题。

## 环境变量与阅读统计（可选）

所有环境变量均为可选项，未配置或服务端查询失败时会自动降级隐藏统计，不会阻塞构建：

| 变量 | 用途 |
|---|---|
| `NEXT_PUBLIC_APP_URL` | 开发时填 `http://localhost:3000`（无尾斜杠），生产环境填线上根 URL，用于规范链接与 JSON-LD |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase 项目 URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 服务端 `service_role` 密钥（仅服务端使用，**切勿**加 `NEXT_PUBLIC_` 前缀） |
| `GITHUB_TOKEN` | 可选，用于提高 `<GitHubRepo />` 调用 GitHub API 的速率限制（仅服务端使用） |

如需启用阅读量与近 14 日全站趋势图，在 Supabase SQL Editor 中执行幂等迁移脚本 [`data/supabase_analytics_full_migration.sql`](https://github.com/gnalli/Lang/blob/main/data/supabase_analytics_full_migration.sql)，然后在 `.env` 中填入 Supabase URL 与服务端密钥即可。`/api/analytics/page-view` 内置有效文章 slug 与静态路径白名单校验及防抖去重。

## 目录结构与 CI

```text
├── app/                     # App Router 页面与 API 路由（含 not-found.tsx、RSS/Atom、Sitemap）
├── components/              # 业务组件与 shadcn/ui（--base ui-sdk）基础原语
├── content/blogs/           # Markdown 博文源文件
├── data/                    # Supabase 分析数据库迁移 SQL
├── docs/                    # 架构决策与业务规则文档
├── lib/                     # 站点配置、搜索索引、TOC 解析、格式化与服务端工具
├── patches/                 # patch-package 构建补丁
├── public/                  # 静态资源、字体分片与 Giscus 主题样式
├── scripts/                 # 字体分片脚本（subset-wenkai.py）
└── content-collections.ts   # 内容集合与 MDX 编译配置
```

GitHub Actions 工作流 [`.github/workflows/ci.yml`](https://github.com/gnalli/Lang/blob/main/.github/workflows/ci.yml) 在每次 `push` 和 `pull_request` 时依次运行 `npm ci`、`npm run typecheck`、`npm run lint` 与 `npm run build`。

## 相关文档

- [AGENTS.md](https://github.com/gnalli/Lang/blob/main/AGENTS.md) — AI 协作边界、运行时锁定、常见坑点与验证流程
- [Architecture Decisions](https://github.com/gnalli/Lang/blob/main/docs/decisions.md) — RSC / Client 边界、Header 偏移、WebGL 架构决策与文档优先级
- [Business Rules & Config](https://github.com/gnalli/Lang/blob/main/docs/business-rules.md) — 内容 Schema、列表行规则、作品路由与统计白名单

## 相关技术与项目

- [Next.js](https://nextjs.org/) — React 全栈框架与 App Router 静态生成
- [Content Collections](https://www.content-collections.dev/) — 类型安全的本地内容编译与索引层
- [UI SDK](https://ui-sdk.dev/) & [shadcn/ui](https://ui.shadcn.com/) — 行为原语与组件样式分发层
- [Tailwind CSS](https://tailwindcss.com/) — 原子化 CSS v4 样式引擎
- [Shiki](https://shiki.style/) & [MiniSearch](https://lucaong.github.io/minisearch/) — 语法高亮与客户端全文检索引擎
- [Motion](https://motion.dev/) & [Giscus](https://giscus.app/) — 动效系统与基于 GitHub Discussions 的评论系统

## 许可

个人博客项目源码仓库（未单独附带开源许可证文件）。
