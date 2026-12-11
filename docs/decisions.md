# Architecture Decisions

> 本文档存放从根目录 [AGENTS.md](../AGENTS.md) 拆出的架构决策、边界约束与渲染机制说明。颜色与主题令牌以 [app/globals.css](../app/globals.css) 为准。

## 1. Server / Client 组件边界与懒加载

- **默认 Server Component**：仅在需要 state、事件处理或浏览器 API 时才加 `"use client"`，并尽量收成叶子组件。
- **Header 与 Footer 拆分**：
  - `components/header/index.tsx`、`header-nav.tsx` 与页脚为 Server Component；`app/(home)/layout.tsx` 与 `app/(pages)/layout.tsx` 分别渲染首页和内页页脚。
  - `header-surface.tsx`（滚动状态，通过 `children` 包裹服务端导航）、`header-search-button.tsx`（快捷键与轻量状态）、主题切换为 Client Component。
- **按需懒加载边界**：
  - 搜索弹窗（`header-command-dialog.tsx`）与趋势抽屉（`header-analytics-drawer.tsx`）必须保持经 `next/dynamic({ ssr: false })` 懒加载，不能改回顶层静态 import。
  - `agentation` 在 `app/layout.tsx` 中仅于 `NODE_ENV === "development"` 时动态导入，确保不进入生产包。

## 2. 组件拆分与命名约定

- **二次出现再抽象**：第二次出现、且后续必须同步修改的 UI 才抽成共享组件或放进 `lib/`；仅使用一次的 JSX 留在原文件。
- **UI 原语边界**：基础 UI 组件统一放在 `components/ui/`（基于 `shadcn/ui` `--base ui-sdk`；`chart.tsx` 基于 `recharts`），不要为了一次性样式去修改其对外 API。
- **样式层顺序**：`app/globals.css` 首行必须声明 `@layer ui-sdk;`（位于 `@import "tailwindcss";` 之前），保证 Tailwind 工具类优先级高于 `ui-sdk` 默认样式层。
- **命名规范**：文件名统一 `kebab-case`，组件导出 `PascalCase`，路由页面使用默认导出。

## 3. Header 高度、偏移与导航对齐

- **单一高度来源**：`--site-header-height` 定义在 `app/globals.css`，`header-surface.tsx` 直接使用 `h-(--site-header-height)`。修改高度时只改该 CSS 变量，并确认头像与主题按钮放得下。
- **统一偏移常量**：页面顶栏占位、标题锚点、TOC sticky 与 404 高度统一使用 `lib/site-header-offset.ts` 的 `SITE_HEADER_OFFSET`，禁止手写 `scroll-mt-20` 等魔法数。
- **导航等距**：链接组内搜索按钮（位于「文章」前面）、导航链接与主题切换共用同一条 gap。文字链接共用 `headerNavLinkClass`，图标按钮共用 `headerIconButtonClass`（`components/header/nav-link-class.ts`），不加圆形边框。

## 4. 首页双底色与 WebGL 动效架构

### 双底色与顶栏/页脚跟随
- **双底色交替**：仅用 `bg-background`（Hero、文章）与 `bg-foreground`（近期文章、作品）交替，不加第三种底色；底色必须写在 `ParticleScroll` 外层容器（`div` / `section`）上。
- **顶栏与页脚跟随**：顶栏在首页滚动后取正下方区块实色（无边框/毛玻璃），压在墨色块上时加 `data-ink`；首页页脚（`data-footer="home"`）始终与作品块反色，内页页脚（`data-footer="page"`）色值见 `app/globals.css`。

### Hero 粒子（Three.js）
- 实现在 `components/home/hero-particles.tsx`，Hero 首屏铺满视口（`SITE_HEADER_OFFSET.heroHeight`），底色 `bg-background`。
- 只能通过 `next/dynamic({ ssr: false })` 加载，严禁让 `three` 进入服务端或其它页面的包。
- 粒子颜色在运行时读取 CSS 变量，不写死色值；指针交互前须校验容器宽高 `> 0` 防除零 `NaN`。
- 桌面端位于文案右侧（花心与文案组中线对齐）；手机端居中落在顶栏和文案之间，不压住文字。

### Particle Scroll（原生 WebGL2）
- 实现在 `components/home/particle-scroll.tsx`（无外部依赖），仅包裹「近期文章」与「文章目录」两段（共用成形线），作品区直接展示。
- 近期文章悬停仅在行底边过成形线后触发，且悬停期间不重拍粒子。
- 该组件会自行栅格化子树，被包内容只能靠背景、边框、文字、图片框与描边图标表达；区块底色必须写在被遮罩外层，否则滚动前不可见。
- 输出画布为内容的兄弟节点，使用 `absolute` 随文档滚动，每帧挪到视口处（上下留余量），外层 `overflow-y: clip`；**不要改回 `fixed`**（合成器滚动快于主线程会露出底色）。
- 滚动惯性不要拖卡片底色的沙；重新进入视口或 `visibilitychange` 恢复时须重置 `lastScroll` / `scrollSmooth` / `lag`，避免惯性剧烈拉扯；卸载时用 `AbortController` 清理未完成图片的 `load` 监听与 `data-particle-wait`。

### 公共降级与资源回收
- Hero 与 Particle Scroll 改动均须保留：尊重减少动效偏好时关闭、离开视口暂停、卸载释放 GPU 资源（`particle-scroll` 还要清 `mask-image`）、无 WebGL 时静默降级。

## 5. 依赖补丁、文档优先级与测试策略

- **依赖补丁**：`patches/` 维护了 `@content-collections/core` 的 `patch-package` 补丁（容器 0-CPU 兜底，由 `postinstall` 自动应用）；升级前须核对并同步更新补丁。`vaul` 及其补丁已随 `ui-sdk` 迁移移除。
- **文档与 Skill 优先级**：项目规范（`AGENTS.md` / `docs/`）> 随包精确文档（`node_modules/next/dist/docs/`、`node_modules/@ui-sdk/react/docs/`）> 局部 Skill（`ui-sdk` 管原语、`shadcn` 管样式/CLI、`vercel-react-best-practices` 管 React/RSC 性能）> Context7 MCP（按需查其他第三方库最新 API）。
- **无测试框架约定**：不主动引入 Jest/Vitest/Playwright；`npm run build` 会预渲染全部博文，仅当纯函数（`parseKeywords`、`extractToc`、`formatDate`）修改出 bug 时，为对应函数补少数用例。
