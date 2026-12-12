import type { Metadata } from "next"
import { tagCountsFromBlogs, type TagCount } from "@/lib/blog-tags"
import { buildPageAlternates, siteConfig } from "@/lib/config"

type BlogCategory = "ops" | "ai" | "notes"

type BlogSectionConfig = {
  category: BlogCategory
  title: string
  description: string
  href: `/${BlogCategory}`
  /** 首页栏目卡片上的短名 */
  shortLabel: string
  /** 首页栏目卡片的一句说明，不带站名 */
  lead: string
  /** 分类 tag 排序时置顶（如运维页的「网络」） */
  primaryTag?: string
  /** 英文前缀 + 中文后缀分开展示，避免混排高度不齐（如 AI教程） */
  titleParts?: { en: string; zh: string }
}

export const BLOG_SECTIONS: Record<BlogCategory, BlogSectionConfig> = {
  ops: {
    category: "ops",
    title: "运维教程",
    description: `运维相关教程与笔记 · ${siteConfig.site.title.default}`,
    href: "/ops",
    shortLabel: "运维",
    lead: "云原生、网络与中间件",
    primaryTag: "网络",
  },
  ai: {
    category: "ai",
    title: "AI教程",
    titleParts: { en: "AI", zh: "教程" },
    description: `AI 应用、Agent 与实践经验 · ${siteConfig.site.title.default}`,
    href: "/ai",
    shortLabel: "AI",
    lead: "Agent 与应用实践",
  },
  notes: {
    category: "notes",
    title: "随记",
    description: `随想与短篇笔记 · ${siteConfig.site.title.default}`,
    href: "/notes",
    shortLabel: "随记",
    lead: "短篇与随想",
  },
}

type BlogLike = {
  category?: string | null
  slug: string
  title: string
  date: string
  wordCount: number
  summary?: string | null
  keywords?: string | null
}

export type TopicPostItem = {
  slug: string
  title: string
  date: string
  wordCount: number
  summary?: string | null
  keywords?: string | null
}

export function resolveBlogCategory(raw: string | undefined | null): BlogCategory {
  if (raw === "ops" || raw === "ai" || raw === "notes") return raw
  return "notes"
}

/** 按 category 筛选博文（frontmatter `category: ops | ai | notes`） */
function blogsForCategory<T extends { category?: string | null }>(
  blogs: readonly T[],
  category: BlogCategory,
): T[] {
  return blogs.filter((b) => resolveBlogCategory(b.category) === category)
}

function sortSectionTags(tags: TagCount[], primaryTag?: string): TagCount[] {
  return [...tags].sort((a, b) => {
    if (primaryTag) {
      if (a.tag === primaryTag) return -1
      if (b.tag === primaryTag) return 1
    }
    return a.tag.localeCompare(b.tag, "zh-CN")
  })
}

export function compareBlogsDesc(
  a: { date: string; slug: string },
  b: { date: string; slug: string },
): number {
  const ta = Date.parse(a.date)
  const tb = Date.parse(b.date)
  const aValid = Number.isFinite(ta)
  const bValid = Number.isFinite(tb)
  if (aValid && bValid && tb !== ta) return tb - ta
  if (aValid !== bValid) return aValid ? -1 : 1
  return b.slug.localeCompare(a.slug)
}

export function buildTopicPageData(blogs: readonly BlogLike[], category: BlogCategory) {
  const section = BLOG_SECTIONS[category]
  const filtered = blogsForCategory(blogs, category)
  const posts: TopicPostItem[] = [...filtered]
    .sort(compareBlogsDesc)
    .map((b) => ({
      slug: b.slug,
      title: b.title,
      date: b.date,
      wordCount: b.wordCount,
      summary: b.summary ?? null,
      keywords: b.keywords ?? null,
    }))
  const tags = sortSectionTags(tagCountsFromBlogs(filtered), section.primaryTag)

  return { section, posts, tags }
}

export function buildTopicMetadata(category: BlogCategory): Metadata {
  const section = BLOG_SECTIONS[category]
  return {
    title: section.title,
    description: section.description,
    alternates: buildPageAlternates(section.href),
    openGraph: {
      title: section.title,
      description: section.description,
      type: "website",
      url: section.href,
      locale: siteConfig.seo.openGraph.locale,
      siteName: siteConfig.seo.openGraph.siteName,
      images: siteConfig.seo.openGraph.images,
    },
  }
}
