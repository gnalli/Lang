"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { useTheme } from "next-themes"
import {
    CheckIcon,
    ChevronRightIcon,
    CompassIcon,
    LineChart,
    MonitorIcon,
    MoonIcon,
    SunIcon,
    SunMoonIcon,
} from "lucide-react"
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandPage,
    CommandShortcut,
} from "@/components/ui/command"
import { toast } from "@/components/ui/toast"
import { BLOG_SECTIONS } from "@/lib/blog-sections"
import {
    MINI_SEARCH_INDEX_OPTIONS,
    type SearchIndexDoc,
    type SearchIndexPayload,
} from "@/lib/search-index"
import { SITE_FOOTER_SITEMAP } from "@/lib/site-nav"

const ANALYTICS_KEYWORDS = ["访问趋势", "趋势", "统计", "pv", "uv", "analytics"] as const
const THEME_KEYWORDS = ["切换主题", "主题", "深色", "浅色", "暗黑", "theme", "dark", "light"] as const
const SECTIONS_KEYWORDS = ["直达栏目", "栏目", "导航", "归档", "运维", "随记", "sections", "ops", "ai", "notes"] as const

function matchesKeywords(query: string, keywords: readonly string[]): boolean {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return true
    return keywords.some(
        (keyword) => keyword.includes(trimmed) || trimmed.includes(keyword),
    )
}

const THEME_OPTIONS = [
    { value: "light", label: "浅色模式", keywords: ["light", "浅色", "白天"], icon: SunIcon },
    { value: "dark", label: "深色模式", keywords: ["dark", "深色", "夜间"], icon: MoonIcon },
    { value: "system", label: "跟随系统", keywords: ["system", "auto", "系统"], icon: MonitorIcon },
] as const

const SECTION_DESTINATIONS = [
    { href: "/", label: "首页", keywords: ["home", "首页"] },
    { href: BLOG_SECTIONS.ai.href, label: BLOG_SECTIONS.ai.title, keywords: ["ai", "agent", "教程"] },
    { href: BLOG_SECTIONS.ops.href, label: BLOG_SECTIONS.ops.title, keywords: ["ops", "运维", "云原生"] },
    { href: BLOG_SECTIONS.notes.href, label: BLOG_SECTIONS.notes.title, keywords: ["notes", "随记"] },
    ...SITE_FOOTER_SITEMAP.filter((item) => item.href !== "/").map((item) => ({
        href: item.href,
        label: item.label,
        keywords: [item.label, item.href],
    })),
]

const SEARCH_INDEX_URL = "/api/search-index"

async function fetchSearchEngine() {
    const [{ default: MiniSearch }, response] = await Promise.all([
        import("minisearch"),
        fetch(SEARCH_INDEX_URL),
    ])
    if (!response.ok) {
        throw new Error("search index fetch failed")
    }
    const payload = (await response.json()) as SearchIndexPayload
    const index = MiniSearch.loadJS<SearchIndexDoc>(
        payload.index,
        MINI_SEARCH_INDEX_OPTIONS,
    )
    return { index, wildcard: MiniSearch.wildcard } as const
}

let cachedEnginePromise: Promise<Awaited<ReturnType<typeof fetchSearchEngine>>> | null = null

export function preloadSearchEngine() {
    if (!cachedEnginePromise) {
        cachedEnginePromise = fetchSearchEngine().catch((error) => {
            cachedEnginePromise = null
            throw error
        })
    }
    return cachedEnginePromise
}

type Props = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onOpenAnalytics: () => void
    returnFocusRef: React.RefObject<HTMLElement | null>
}

export function HeaderCommandDialog({
    open,
    onOpenChange,
    onOpenAnalytics,
    returnFocusRef,
}: Props) {
    const [query, setQuery] = React.useState("")
    const [pages, setPages] = React.useState<string[]>([])
    const [engine, setEngine] = React.useState<Awaited<ReturnType<typeof fetchSearchEngine>> | null>(
        null,
    )
    const [status, setStatus] = React.useState<"idle" | "loading" | "ready" | "error">("idle")
    const router = useRouter()
    const { theme, setTheme } = useTheme()

    const currentPage = pages[pages.length - 1]
    const isRoot = pages.length === 0

    const ensureSearchEngine = React.useCallback(() => {
        if (engine) return
        setStatus("loading")
        void preloadSearchEngine()
            .then((result) => {
                setEngine(result)
                setStatus("ready")
            })
            .catch(() => {
                setStatus("error")
            })
    }, [engine])

    React.useEffect(() => {
        if (!open || engine) return
        let cancelled = false
        void Promise.resolve()
            .then(() => {
                if (!cancelled) setStatus("loading")
                return preloadSearchEngine()
            })
            .then((result) => {
                if (!cancelled) {
                    setEngine(result)
                    setStatus("ready")
                }
            })
            .catch(() => {
                if (!cancelled) setStatus("error")
            })
        return () => {
            cancelled = true
        }
    }, [open, engine])

    const searchedBlogs = React.useMemo(() => {
        const trimmed = query.trim()
        if (!isRoot || !trimmed || !engine) return []
        const ranked = engine.index.search(trimmed, { boost: { title: 3, keywords: 2 } })
        if (!/\p{Script=Han}/u.test(trimmed)) return ranked.slice(0, 8)

        const needle = trimmed.toLowerCase()
        const matchesTitle = (blog: (typeof ranked)[number]) =>
            blog.title.toLowerCase().includes(needle)
        const titles = engine.index.search(engine.wildcard, {
            filter: matchesTitle,
        })
        const bySlug = new Map<string, (typeof ranked)[number]>()
        for (const blog of [...ranked.filter(matchesTitle), ...titles, ...ranked]) {
            if (!bySlug.has(blog.slug)) bySlug.set(blog.slug, blog)
        }
        return Array.from(bySlug.values()).slice(0, 8)
    }, [engine, isRoot, query])

    const showResults = query.trim().length > 0
    const showAnalyticsAction = matchesKeywords(query, ANALYTICS_KEYWORDS)
    const showThemeAction = matchesKeywords(query, THEME_KEYWORDS)
    const showSectionsAction = matchesKeywords(query, SECTIONS_KEYWORDS)
    const hasRootActions = showAnalyticsAction || showThemeAction || showSectionsAction

    const placeholder =
        currentPage === "theme"
            ? "选择主题…（Backspace 返回）"
            : currentPage === "sections"
              ? "选择页面或栏目…（Backspace 返回）"
              : "搜索文章或命令…"

    return (
        <CommandDialog
            container={typeof document !== "undefined" ? document.body : undefined}
            finalFocus="none"
            onOpenChangeComplete={(nextOpen) => {
                if (nextOpen) return
                setPages([])
                setQuery("")
                if (returnFocusRef.current?.isConnected) {
                    returnFocusRef.current.focus({ preventScroll: true })
                }
                returnFocusRef.current = null
            }}
            open={open}
            onOpenChange={onOpenChange}
            showCloseButton
            title="搜索文章"
            description="搜索文章标题、正文或快捷操作"
            className="max-sm:top-[max(1rem,env(safe-area-inset-top))] sm:max-w-md!"
        >
            <Command
                filter={isRoot ? false : "fuzzy"}
                pages={pages}
                onPagesChange={setPages}
                query={query}
                onQueryChange={setQuery}
                onKeyDownCapture={(event) => {
                    if (
                        event.key === "Enter" &&
                        (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
                    ) {
                        event.stopPropagation()
                    }
                }}
            >
                <CommandInput className="pr-8" placeholder={placeholder} />
                {isRoot && status === "loading" && showResults ? (
                    <p role="status" className="py-6 text-center text-sm text-muted-foreground">
                        正在加载搜索索引…
                    </p>
                ) : isRoot && status === "error" && showResults ? (
                    <div className="flex items-center justify-center gap-3 py-3 text-sm">
                        <span role="status">搜索索引加载失败</span>
                        <button
                            type="button"
                            className="min-h-11 underline"
                            onClick={ensureSearchEngine}
                        >
                            重试
                        </button>
                    </div>
                ) : (
                    <>
                        {!isRoot || showResults ? <CommandEmpty>未找到匹配项</CommandEmpty> : null}
                        <CommandList className="max-sm:max-h-[min(18rem,45dvh)] overscroll-contain">
                            <CommandPage>
                                {showResults && searchedBlogs.length > 0 ? (
                                    <CommandGroup heading="博文搜索">
                                        {searchedBlogs.map((blog) => (
                                            <CommandItem
                                                key={blog.id}
                                                value={blog.slug}
                                                onSelect={() => {
                                                    returnFocusRef.current = null
                                                    onOpenChange(false)
                                                    router.push(
                                                        `/blog/${encodeURIComponent(blog.slug)}`,
                                                    )
                                                }}
                                            >
                                                <div className="flex min-w-0 flex-col gap-0.5">
                                                    <span className="truncate">{blog.title}</span>
                                                    {blog.summary ? (
                                                        <span className="line-clamp-1 text-xs text-muted-foreground">
                                                            {blog.summary}
                                                        </span>
                                                    ) : null}
                                                </div>
                                            </CommandItem>
                                        ))}
                                    </CommandGroup>
                                ) : null}
                                {hasRootActions ? (
                                    <CommandGroup heading="快捷操作">
                                        {showAnalyticsAction ? (
                                            <CommandItem
                                                value="analytics"
                                                onSelect={() => {
                                                    setQuery("")
                                                    onOpenAnalytics()
                                                }}
                                            >
                                                <LineChart aria-hidden />
                                                <span>全站访问趋势（PV / UV）</span>
                                                <CommandShortcut>⌘.</CommandShortcut>
                                            </CommandItem>
                                        ) : null}
                                        {showThemeAction ? (
                                            <CommandItem value="theme" page="theme">
                                                <SunMoonIcon aria-hidden />
                                                <span>切换主题…</span>
                                                <ChevronRightIcon className="ml-auto size-3.5 text-muted-foreground" aria-hidden />
                                            </CommandItem>
                                        ) : null}
                                        {showSectionsAction ? (
                                            <CommandItem value="sections" page="sections">
                                                <CompassIcon aria-hidden />
                                                <span>直达栏目…</span>
                                                <ChevronRightIcon className="ml-auto size-3.5 text-muted-foreground" aria-hidden />
                                            </CommandItem>
                                        ) : null}
                                    </CommandGroup>
                                ) : null}
                            </CommandPage>

                            <CommandPage value="theme">
                                <CommandGroup heading="外观主题">
                                    {THEME_OPTIONS.map((option) => {
                                        const Icon = option.icon
                                        const isActive = theme === option.value
                                        return (
                                            <CommandItem
                                                key={option.value}
                                                value={option.value}
                                                label={option.label}
                                                keywords={[...option.keywords]}
                                                onSelect={() => {
                                                    setTheme(option.value)
                                                    toast.success(`已切换至${option.label}`)
                                                    returnFocusRef.current = null
                                                    onOpenChange(false)
                                                }}
                                            >
                                                <Icon aria-hidden />
                                                <span>{option.label}</span>
                                                {isActive ? (
                                                    <CheckIcon className="ml-auto size-3.5 opacity-100!" aria-hidden />
                                                ) : null}
                                            </CommandItem>
                                        )
                                    })}
                                </CommandGroup>
                            </CommandPage>

                            <CommandPage value="sections">
                                <CommandGroup heading="栏目与页面">
                                    {SECTION_DESTINATIONS.map((dest) => (
                                        <CommandItem
                                            key={dest.href}
                                            value={dest.href}
                                            label={dest.label}
                                            keywords={[...dest.keywords]}
                                            onSelect={() => {
                                                returnFocusRef.current = null
                                                onOpenChange(false)
                                                router.push(dest.href)
                                            }}
                                        >
                                            <span>{dest.label}</span>
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </CommandPage>
                        </CommandList>
                    </>
                )}
            </Command>
        </CommandDialog>
    )
}
