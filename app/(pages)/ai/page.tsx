import { allBlogs } from "content-collections"
import { BrainCircuit } from "lucide-react"
import { TopicPageShell } from "@/components/topic/topic-page-shell"
import { buildTopicMetadata, buildTopicPageData, BLOG_SECTIONS } from "@/lib/blog-sections"

const section = BLOG_SECTIONS.ai

export const metadata = buildTopicMetadata("ai")

export default function AiPage() {
  const { posts, tags } = buildTopicPageData(allBlogs, "ai")

  return (
    <TopicPageShell
      icon={BrainCircuit}
      title={section.title}
      titleParts={section.titleParts}
      posts={posts}
      tags={tags}
      path={section.href}
    />
  )
}
