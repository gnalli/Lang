"use client"

import * as React from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"
import { motion, useReducedMotion } from "motion/react"
import { Button } from "@/components/ui/button"
import { formatDotMonthDay } from "@/lib/format-date"
import { PostListInlineSummary } from "@/components/blog/post-list-inline-summary"
import { cn } from "@/lib/utils"

export type ArchivePostItem = {
  slug: string
  title: string
  date: string
  summary?: string | null
}

const easeOut = [0.25, 0.46, 0.45, 0.94] as const

const PAGE_SIZE = 50

const SHANGHAI_YEAR = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
})

function extractYear(date: string): string {
  const isoDate = date.trim().match(/^(\d{4})-\d{2}-\d{2}$/)
  if (isoDate) return isoDate[1]!
  const d = new Date(date)
  if (!Number.isNaN(d.getTime())) {
    return SHANGHAI_YEAR.format(d)
  }
  const prefix = date.trim().match(/^(\d{4})/)
  return prefix ? prefix[1]! : "未知"
}

function groupByYear(posts: ArchivePostItem[]) {
  const groups: { year: string; items: ArchivePostItem[] }[] = []
  for (const post of posts) {
    const year = extractYear(post.date)
    const last = groups[groups.length - 1]
    if (!last || last.year !== year) {
      groups.push({ year, items: [post] })
    } else {
      last.items.push(post)
    }
  }
  return groups
}

const ArchivePostRow = React.memo(function ArchivePostRow({
  post,
  active,
  reduceMotion,
  onActivate,
}: {
  post: ArchivePostItem
  active: boolean
  reduceMotion: boolean | null
  onActivate: (slug: string) => void
}) {
  return (
    <li className="border-b border-foreground/15 last:border-b-0">
      <Link
        href={`/blog/${post.slug}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onActivate(post.slug)
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            onActivate(post.slug)
          }
        }}
        className={cn(
          "group/row grid grid-cols-[3.25rem_1fr] gap-x-4 no-underline transition-colors duration-300 sm:grid-cols-[3.5rem_1fr] sm:gap-x-6",
          active
            ? "bg-primary px-4 py-6 text-primary-foreground sm:px-5 sm:py-7"
            : "py-6 text-foreground sm:py-7",
        )}
      >
        <time
          dateTime={post.date}
          className={cn(
            "pt-0.5 text-sm tabular-nums",
            active ? "text-primary-foreground/85" : "text-muted-foreground",
          )}
        >
          {formatDotMonthDay(post.date)}
        </time>

        <div className="min-w-0">
          <h3
            className={cn(
              "text-pretty font-semibold leading-snug transition-colors",
              active
                ? "text-lg text-primary-foreground sm:text-xl"
                : "text-base text-foreground sm:text-lg",
            )}
          >
            {post.title}
          </h3>
          <PostListInlineSummary
            summary={post.summary}
            active={active}
            reduceMotion={reduceMotion}
          />
        </div>
      </Link>
    </li>
  )
})

export function ArchiveListExpandable({ posts }: { posts: ArchivePostItem[] }) {
  const reduceMotion = useReducedMotion()
  const [visibleCount, setVisibleCount] = React.useState(() =>
    Math.min(PAGE_SIZE, posts.length),
  )
  const [activeSlug, setActiveSlug] = React.useState<string | null>(null)

  const effectiveVisibleCount = Math.min(visibleCount, posts.length)

  const totalCountByYear = React.useMemo(() => {
    const counts = new Map<string, number>()
    for (const group of groupByYear(posts)) {
      counts.set(group.year, (counts.get(group.year) ?? 0) + group.items.length)
    }
    return counts
  }, [posts])

  const visiblePosts = React.useMemo(
    () => posts.slice(0, effectiveVisibleCount),
    [posts, effectiveVisibleCount],
  )
  const groups = React.useMemo(() => groupByYear(visiblePosts), [visiblePosts])
  const hasMore = effectiveVisibleCount < posts.length

  const loadMore = () => {
    setVisibleCount((c) => Math.min(c + PAGE_SIZE, posts.length))
  }

  return (
    <div
      className="flex flex-col"
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setActiveSlug(null)
      }}
      onBlur={(event) => {
        const next = event.relatedTarget
        if (next instanceof Node && event.currentTarget.contains(next)) return
        setActiveSlug(null)
      }}
    >
      {groups.map((group, groupIndex) => (
        <motion.section
          key={`${group.year}-${groupIndex}`}
          className={cn(
            "relative motion-reduce:opacity-100! motion-reduce:transform-none!",
            groupIndex > 0 && "mt-14 sm:mt-16",
          )}
          aria-labelledby={`archive-year-heading-${group.year}-${groupIndex}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: 0.45,
                  delay: Math.min(groupIndex * 0.06, 0.25),
                  ease: easeOut,
                }
          }
        >
          <h2
            id={`archive-year-heading-${group.year}-${groupIndex}`}
            className="mb-5 flex flex-wrap items-baseline justify-center gap-x-1 text-balance text-center sm:mb-6"
          >
            <span className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {group.year}
            </span>
            <span className="text-xs font-normal tabular-nums text-muted-foreground sm:text-sm">
              （共 {totalCountByYear.get(group.year) ?? group.items.length} 篇）
            </span>
          </h2>

          <ul role="list">
            {group.items.map((blog) => (
              <ArchivePostRow
                key={blog.slug}
                post={blog}
                active={activeSlug === blog.slug}
                reduceMotion={reduceMotion}
                onActivate={setActiveSlug}
              />
            ))}
          </ul>
        </motion.section>
      ))}

      {hasMore ? (
        <div className="mt-10 flex justify-center sm:mt-12">
          <Button
            type="button"
            variant="default"
            size="lg"
            onClick={loadMore}
            className="shadow-md"
            aria-label={`再加载 ${Math.min(PAGE_SIZE, posts.length - effectiveVisibleCount)} 篇文章`}
          >
            <ChevronDown data-icon="inline-start" className="size-5" aria-hidden />
            查看更多
          </Button>
        </div>
      ) : null}
    </div>
  )
}
