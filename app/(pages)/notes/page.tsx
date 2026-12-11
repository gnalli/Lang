import { allBlogs } from "content-collections"
import { NotebookPen } from "lucide-react"
import { TopicPageShell } from "@/components/topic/topic-page-shell"
import { buildTopicMetadata, buildTopicPageData, BLOG_SECTIONS } from "@/lib/blog-sections"

const section = BLOG_SECTIONS.notes

export const metadata = buildTopicMetadata("notes")

export default function NotesPage() {
  const { posts, tags } = buildTopicPageData(allBlogs, "notes")

  return <TopicPageShell icon={NotebookPen} title={section.title} posts={posts} tags={tags} path={section.href} />
}
