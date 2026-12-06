import { siteConfig } from "@/lib/config"
import {
  escapeXml,
  feedCacheHeaders,
  getPostsForFeed,
  getSiteOrigin,
  latestFeedDate,
  parseFeedDate,
  rssItemCategoriesXml,
} from "@/lib/feed-shared"

export const revalidate = 3600

export async function GET() {
  const siteTitle = siteConfig.site.title.default
  const siteDesc = siteConfig.site.description
  const posts = getPostsForFeed()

  const itemsXml = posts
    .map((post) => {
      const categoriesXml = rssItemCategoriesXml(post.categories)
      const categoriesBlock = categoriesXml ? `\n${categoriesXml}` : ""
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(post.url)}</link>
      <guid isPermaLink="true">${escapeXml(post.url)}</guid>
      <pubDate>${escapeXml(parseFeedDate(post.date).toUTCString())}</pubDate>
      <dc:creator>${escapeXml(post.authorName)}</dc:creator>${categoriesBlock}
      <description>${escapeXml(post.summaryLine)}</description>
    </item>`
    })
    .join("\n")

  const baseUrl = getSiteOrigin()
  const feedUrl = `${baseUrl}/rss.xml`
  const homeUrl = `${baseUrl}/`
  const lastBuild = latestFeedDate(posts).toUTCString()

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>${escapeXml(siteTitle)}</title>
    <link>${escapeXml(homeUrl)}</link>
    <description>${escapeXml(siteDesc)}</description>
    <language>zh-CN</language>
    <lastBuildDate>${escapeXml(lastBuild)}</lastBuildDate>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      ...feedCacheHeaders(),
    },
  })
}
