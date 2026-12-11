import { allBlogs } from "content-collections"
import type { Metadata } from "next"
import { HomeHero } from "@/components/home/home-hero"
import { HomeRecentPosts } from "@/components/home/home-recent-posts"
import { HomeShelf, type HomeSectionCard } from "@/components/home/home-shelf"
import { ParticleScroll } from "@/components/home/particle-scroll"
import { parseKeywords } from "@/lib/blog-tags"
import { BLOG_SECTIONS, compareBlogsDesc, resolveBlogCategory } from "@/lib/blog-sections"
import { PageViewBeacon } from "@/components/analytics/page-view-beacon"
import { WebsiteJsonLd } from "@/components/seo/website-json-ld"
import { buildPageAlternates, siteConfig } from "@/lib/config"

export const metadata: Metadata = {
  description: siteConfig.site.description,
  alternates: buildPageAlternates("/"),
  openGraph: {
    type: "website",
    url: "/",
    title: siteConfig.site.title.default,
    description: siteConfig.site.description,
    siteName: siteConfig.seo.openGraph.siteName,
    locale: siteConfig.seo.openGraph.locale,
    images: siteConfig.seo.openGraph.images,
  },
}

export default async function HomePage() {
  const sorted = [...allBlogs].sort(compareBlogsDesc)
  const sections: HomeSectionCard[] = (["ai", "ops", "notes"] as const).map((category) => {
    const section = BLOG_SECTIONS[category]
    const posts = sorted.filter((blog) => resolveBlogCategory(blog.category) === category)
    return {
      href: section.href,
      label: section.shortLabel,
      lead: section.lead,
      count: posts.length,
    }
  })
  sections.sort((a, b) => Number(b.count > 0) - Number(a.count > 0))
  const recentItems = sorted.slice(0, 10).map((b) => ({
    slug: b.slug,
    title: b.title,
    date: b.date,
    tags: parseKeywords(b.keywords),
    wordCount: b.wordCount,
  }))

  return (
    <>
      <HomeHero />
      <div
        data-home-ink=""
        className="relative -mx-4 overflow-x-clip bg-foreground text-background sm:-mx-6"
      >
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
          <WebsiteJsonLd />
          <ParticleScroll>
            <HomeRecentPosts posts={recentItems} />
          </ParticleScroll>
          <PageViewBeacon path="/" />
        </div>
      </div>
      <HomeShelf sections={sections} />
    </>
  )
}
