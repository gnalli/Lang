import { siteConfig } from "@/lib/config"
import {
  atomEntryCategoriesXml,
  escapeXml,
  feedCacheHeaders,
  getPostsForFeed,
  getSiteOrigin,
  latestFeedDate,
  parseFeedDate,
} from "@/lib/feed-shared"

export const revalidate = 3600

export async function GET() {
  const siteTitle = siteConfig.site.title.default
  const siteDesc = siteConfig.site.description
  const posts = getPostsForFeed()
  const baseUrl = getSiteOrigin()
  const atomSelf = `${baseUrl}/atom.xml`
  const homeUrl = `${baseUrl}/`

  const feedUpdated = latestFeedDate(posts).toISOString()

  const entriesXml = posts
    .map((post) => {
      const pubDate = parseFeedDate(post.date)
      const rawUpdDate = post.updated?.trim() ? parseFeedDate(post.updated) : pubDate
      const updDate = rawUpdDate.getTime() < pubDate.getTime() ? pubDate : rawUpdDate
      const pub = pubDate.toISOString()
      const upd = updDate.toISOString()
      const categoriesXml = atomEntryCategoriesXml(post.categories)
      const categoriesBlock = categoriesXml ? `\n${categoriesXml}` : ""
      return `  <entry>
    <title>${escapeXml(post.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(post.url)}" />
    <id>${escapeXml(post.url)}</id>
    <published>${pub}</published>
    <updated>${upd}</updated>
    <author>
      <name>${escapeXml(post.authorName)}</name>
    </author>${categoriesBlock}
    <summary type="text">${escapeXml(post.summaryLine)}</summary>
  </entry>`
    })
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escapeXml(siteTitle)}</title>
  <subtitle>${escapeXml(siteDesc)}</subtitle>
  <link rel="alternate" type="text/html" href="${escapeXml(homeUrl)}" />
  <link rel="self" type="application/atom+xml" href="${escapeXml(atomSelf)}" />
  <id>${escapeXml(homeUrl)}</id>
  <updated>${feedUpdated}</updated>
${entriesXml}
</feed>`

  return new Response(xml, {
    headers: {
      "Content-Type": "application/atom+xml; charset=utf-8",
      ...feedCacheHeaders(),
    },
  })
}
