import type { Metadata } from "next"
import { allBlogs } from "content-collections"
import { ArchiveListExpandable } from "@/components/archive/archive-list-expandable"
import { PageViewBeacon } from "@/components/analytics/page-view-beacon"
import { compareBlogsDesc } from "@/lib/blog-sections"
import { buildPageAlternates, siteConfig } from "@/lib/config"

const archiveDesc = `按年份归档的全部文章 · ${siteConfig.site.title.default}`

export const metadata: Metadata = {
  title: "归档",
  description: archiveDesc,
  alternates: buildPageAlternates("/archive"),
  openGraph: {
    title: "归档",
    description: archiveDesc,
    type: "website",
    url: "/archive",
    locale: siteConfig.seo.openGraph.locale,
    siteName: siteConfig.seo.openGraph.siteName,
    images: siteConfig.seo.openGraph.images,
  },
}

export default function ArchivePage() {
  const posts = [...allBlogs]
    .sort(compareBlogsDesc)
    .map((b) => ({
      slug: b.slug,
      title: b.title,
      date: b.date,
      summary: b.summary?.trim() || null,
    }))

  return (
    <div className="mx-auto w-full max-w-3xl px-4 pb-20 pt-8 sm:px-6 sm:pt-10">
      {posts.length > 0 ? (
        <ArchiveListExpandable posts={posts} />
      ) : (
        <p className="text-sm text-muted-foreground">暂无文章</p>
      )}
      <PageViewBeacon path="/archive" />
    </div>
  )
}
