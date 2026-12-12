import {
  BLOG_SECTIONS,
  resolveBlogCategory,
} from "@/lib/blog-sections"
import { parseKeywords } from "@/lib/blog-tags"
import {
  siteConfig,
  siteSeoOrigin,
} from "@/lib/config"

type Blog = {
  title: string
  slug: string
  date: string
  updated?: string
  summary?: string | null
  keywords?: string | null
  category?: string | null
}

function iso(d: string | undefined): string | undefined {
  const trimmed = d?.trim()
  if (!trimmed) return undefined
  const t = new Date(trimmed)
  return Number.isNaN(t.getTime()) ? undefined : t.toISOString()
}

function absUrl(path: string): string {
  const base = siteSeoOrigin()
  const p = path.startsWith("/") ? path : `/${path}`
  return `${base}${p}`
}

function articleHeroImageAbs(): string | undefined {
  const configured = siteConfig.site.image?.trim()
  if (configured && /^https?:\/\//i.test(configured)) return configured
  if (configured) {
    try {
      return new URL(configured, siteConfig.seo.metadataBase).toString()
    } catch {
      return undefined
    }
  }
  const rel = siteConfig.seo.openGraph.images?.[0]?.url
  if (typeof rel !== "string") return undefined
  const trimmedRel = rel.trim()
  if (!trimmedRel) return undefined
  if (/^https?:\/\//i.test(trimmedRel)) return trimmedRel
  try {
    return new URL(trimmedRel, siteConfig.seo.metadataBase).toString()
  } catch {
    return undefined
  }
}

function publisherLogoAbs(): string | undefined {
  return articleHeroImageAbs()
}

function buildBreadcrumbList(blog: Blog, pageUrl: string) {
  const section = BLOG_SECTIONS[resolveBlogCategory(blog.category)]
  const sectionUrl = absUrl(section.href)

  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "首页",
        item: absUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: section.title,
        item: sectionUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: blog.title,
        item: pageUrl,
      },
    ],
  }
}

export function ArticleJsonLd({ blog, pageUrl }: { blog: Blog; pageUrl: string }) {
  const publisherUrl = siteSeoOrigin()
  const image = articleHeroImageAbs()
  const logo = publisherLogoAbs()
  const keywords = parseKeywords(blog.keywords)
  const section = BLOG_SECTIONS[resolveBlogCategory(blog.category)]

  const datePublished = iso(blog.date)
  const dateModified = iso(blog.updated?.trim() || blog.date)

  const blogPosting = {
    "@type": "BlogPosting",
    headline: blog.title,
    url: pageUrl,
    description: blog.summary?.trim() || undefined,
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    inLanguage: "zh-CN",
    articleSection: section.title,
    ...(image ? { image: [image] } : {}),
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
    author: [
      {
        "@type": "Person",
        name: siteConfig.site.author.name,
        url: absUrl(siteConfig.site.author.profilePath),
      },
    ],
    publisher: {
      "@type": "Organization",
      name: siteConfig.site.title.default,
      url: publisherUrl,
      ...(logo
        ? {
          logo: {
            "@type": "ImageObject",
            url: logo,
          },
        }
        : {}),
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  }

  const data = {
    "@context": "https://schema.org",
    "@graph": [blogPosting, buildBreadcrumbList(blog, pageUrl)],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  )
}
