import { allBlogs } from "content-collections"
import { Feather } from "lucide-react"
import { TopicPageShell } from "@/components/topic/topic-page-shell"
import { buildTopicMetadata, buildTopicPageData, BLOG_SECTIONS } from "@/lib/blog-sections"

const section = BLOG_SECTIONS.ops

export const metadata = buildTopicMetadata("ops")

export default function OpsPage() {
  const { posts, tags } = buildTopicPageData(allBlogs, "ops")

  return <TopicPageShell icon={Feather} title={section.title} posts={posts} tags={tags} path={section.href} />
}
