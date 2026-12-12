"use client"

import * as React from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import type { TagCount } from "@/lib/blog-tags"
import { parseKeywords } from "@/lib/blog-tags"
import type { TopicPostItem } from "@/lib/blog-sections"
import { formatDateList } from "@/lib/format-date"
import { PostListInlineSummary } from "@/components/blog/post-list-inline-summary"
import { SITE_HEADER_OFFSET } from "@/lib/site-header-offset"
import { cn } from "@/lib/utils"

const PAGE_SIZE = 15

function TopicPagination({
  page,
  totalPages,
  onPageChange,
}: {
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}) {
  if (totalPages <= 1) return null

  return (
    <nav
      aria-label="博文列表分页"
      className="mt-10 flex items-center justify-center gap-3 sm:gap-4"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm transition-colors touch-manipulation",
          page <= 1
            ? "cursor-not-allowed text-muted-foreground/40"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        上一页
      </button>
      <span className="min-w-18 text-center text-sm tabular-nums text-muted-foreground">
        {page} / {totalPages}
      </span>
      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        className={cn(
          "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 text-sm transition-colors touch-manipulation",
          page >= totalPages
            ? "cursor-not-allowed text-muted-foreground/40"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        下一页
      </button>
    </nav>
  )
}

const TopicPostRow = React.memo(function TopicPostRow({
  post,
  index,
  active,
  reduceMotion,
  onActivate,
}: {
  post: TopicPostItem
  index: number
  active: boolean
  reduceMotion: boolean | null
  onActivate: (index: number) => void
}) {
  return (
    <li className="border-b border-foreground/15 last:border-b-0">
      <Link
        href={`/blog/${post.slug}`}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") onActivate(index)
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) {
            onActivate(index)
          }
        }}
        className={cn(
          "group/row relative grid grid-cols-1 gap-y-1.5 no-underline transition-colors duration-300 active:opacity-75 sm:active:opacity-100 sm:grid-cols-[6.5rem_1fr] sm:gap-x-6",
          active
            ? "bg-primary px-4 py-6 text-primary-foreground sm:px-5 sm:py-7"
            : "py-6 text-foreground sm:py-7",
        )}
      >
        <AnimatePresence initial={false}>
          {active ? (
            <motion.span
              key="word-count"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="pointer-events-none absolute top-5 right-4 text-xs tabular-nums text-primary-foreground/80 sm:top-6 sm:right-5 sm:text-sm"
            >
              {post.wordCount.toLocaleString("zh-CN")} 字
            </motion.span>
          ) : null}
        </AnimatePresence>

        <time
          dateTime={post.date}
          className={cn(
            "pt-0.5 text-sm tabular-nums",
            active ? "text-primary-foreground/85" : "text-muted-foreground",
          )}
        >
          {formatDateList(post.date)}
        </time>

        <div className="min-w-0 sm:pr-16">
          <h2
            className={cn(
              "text-pretty font-semibold leading-snug transition-colors",
              active
                ? "text-lg text-primary-foreground sm:text-xl"
                : "text-base text-foreground sm:text-lg",
            )}
          >
            {post.title}
          </h2>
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

function TagLabel({ label, selected }: { label: string; selected: boolean }) {
  return (
    <span className="inline-grid justify-items-start">
      <span
        aria-hidden="true"
        className="invisible col-start-1 row-start-1 font-medium select-none"
      >
        {label}
      </span>
      <span
        className={cn(
          "col-start-1 row-start-1",
          selected ? "font-medium" : "font-normal",
        )}
      >
        {label}
      </span>
    </span>
  )
}

export function TopicPageContent({
  posts,
  tags,
}: {
  posts: TopicPostItem[]
  tags: TagCount[]
}) {
  const reduceMotion = useReducedMotion()
  const [activeTag, setActiveTag] = React.useState<string | null>(null)
  const [page, setPage] = React.useState(1)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)
  const listRef = React.useRef<HTMLDivElement>(null)
  const pendingScrollRef = React.useRef(false)

  const filtered = React.useMemo(() => {
    if (!activeTag) return posts
    const needle = activeTag.toLowerCase()
    return posts.filter((post) =>
      parseKeywords(post.keywords).some((t) => t.toLowerCase() === needle),
    )
  }, [activeTag, posts])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const pageItems = React.useMemo(
    () =>
      filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
      ),
    [filtered, currentPage],
  )

  React.useEffect(() => {
    if (!pendingScrollRef.current) return
    pendingScrollRef.current = false
    listRef.current?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    })
  }, [currentPage, reduceMotion])

  const selectTag = (next: string | null) => {
    setActiveTag(next)
    setActiveIndex(null)
    setPage(1)
  }

  const tagButtonClass = (selected: boolean) =>
    cn(
      "inline-flex items-baseline gap-1.5 text-sm font-normal transition-colors sm:text-base",
      selected
        ? "text-foreground"
        : "text-muted-foreground hover:text-foreground",
    )

  return (
    <div className="text-left">
      <nav
        className="mt-10 flex w-full flex-wrap items-center justify-start gap-x-4 gap-y-3 sm:gap-x-6"
        aria-label="博文分类"
      >
        <button
          type="button"
          aria-pressed={activeTag === null}
          onClick={() => selectTag(null)}
          className={tagButtonClass(activeTag === null)}
        >
          <TagLabel label="全部" selected={activeTag === null} />
          <span className="text-xs tabular-nums text-muted-foreground/70 sm:text-sm">
            {posts.length}
          </span>
        </button>
        {tags.map(({ tag, count }) => {
          const isSelected = activeTag?.toLowerCase() === tag.toLowerCase()
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={isSelected}
              onClick={() => selectTag(tag)}
              className={tagButtonClass(isSelected)}
            >
              <TagLabel label={tag} selected={isSelected} />
              <span className="text-xs tabular-nums text-muted-foreground/70 sm:text-sm">
                {count}
              </span>
            </button>
          )
        })}
      </nav>

      <div ref={listRef} className={cn("mt-8 sm:mt-18", SITE_HEADER_OFFSET.anchorScrollMargin)}>
        <div
          className="hidden sm:grid grid-cols-[5.5rem_1fr] gap-x-4 border-b border-foreground/15 pb-3 text-[0.6875rem] font-medium tracking-[0.14em] text-muted-foreground uppercase sm:grid-cols-[6.5rem_1fr] sm:gap-x-6"
          aria-hidden
        >
          <span>日期</span>
          <span>标题</span>
        </div>

        {pageItems.length > 0 ? (
          <ul
            role="list"
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") setActiveIndex(null)
            }}
            onBlur={(event) => {
              const next = event.relatedTarget
              if (next instanceof Node && event.currentTarget.contains(next)) return
              setActiveIndex(null)
            }}
          >
            {pageItems.map((post, index) => (
              <TopicPostRow
                key={post.slug}
                post={post}
                index={index}
                active={activeIndex === index}
                reduceMotion={reduceMotion}
                onActivate={setActiveIndex}
              />
            ))}
          </ul>
        ) : (
          <p className="py-12 text-center text-sm text-muted-foreground">暂无文章</p>
        )}

        <TopicPagination
          page={currentPage}
          totalPages={totalPages}
          onPageChange={(nextPage) => {
            const clamped = Math.max(1, Math.min(nextPage, totalPages))
            if (clamped === currentPage) return
            pendingScrollRef.current = true
            setActiveIndex(null)
            setPage(clamped)
          }}
        />
      </div>
    </div>
  )
}
