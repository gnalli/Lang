"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { LineChart } from "lucide-react"
import {
    Command,
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
    CommandShortcut,
} from "@/components/ui/command"
import {
    MINI_SEARCH_INDEX_OPTIONS,
    type SearchIndexDoc,
    type SearchIndexPayload,
} from "@/lib/search-index"

const ANALYTICS_KEYWORDS = ["访问趋势", "趋势", "统计", "pv", "uv", "analytics"] as const

function matchesKeywords(query: string, keywords: readonly string[]): boolean {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return true
    return keywords.some(
        (keyword) => keyword.includes(trimmed) || trimmed.includes(keyword),
    )
}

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

function getAnalyticsShortcutLabel(): string {
    if (typeof navigator === "undefined") return "⌘."
    const platform = navigator.platform || navigator.userAgent
    return /Mac|iPhone|iPad|iPod/i.test(platform) ? "⌘." : "Ctrl+."
}

type Props = {
    open: boolean
    onOpenChange: (open: boolean) => void
    onOpenAnalytics: () => void
    onBeforeNavigate: () => void
    onAfterClose?: () => void
    suppressFinalFocus: boolean
    returnFocusRef: React.RefObject<HTMLElement | null>
}

export function HeaderCommandDialog({
    open,
    onOpenChange,
    onOpenAnalytics,
    onBeforeNavigate,
    onAfterClose,
    suppressFinalFocus,
    returnFocusRef,
}: Props) {
    const [query, setQuery] = React.useState("")
    const [engine, setEngine] = React.useState<Awaited<ReturnType<typeof fetchSearchEngine>> | null>(
        null,
    )
    const [status, setStatus] = React.useState<"idle" | "loading" | "ready" | "error">("idle")
    const router = useRouter()
    const shortcutLabel = getAnalyticsShortcutLabel()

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
        if (!trimmed || !engine) return []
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
    }, [engine, query])

    const showResults = query.trim().length > 0
    const showAnalyticsAction = matchesKeywords(query, ANALYTICS_KEYWORDS)
    const resolveFinalFocus = React.useCallback(
        () => (returnFocusRef.current?.isConnected ? returnFocusRef.current : null),
        [returnFocusRef],
    )

    return (
        <CommandDialog
            container={typeof document !== "undefined" ? document.body : undefined}
            finalFocus={suppressFinalFocus ? "none" : resolveFinalFocus}
            onOpenChangeComplete={(nextOpen) => {
                if (nextOpen) return
                setQuery("")
                returnFocusRef.current = null
                onAfterClose?.()
            }}
            open={open}
            onOpenChange={onOpenChange}
            showCloseButton
            title="搜索文章"
            description="搜索文章标题、正文或快捷操作"
            className="max-sm:top-[max(1rem,env(safe-area-inset-top))] sm:max-w-md!"
        >
            <Command
                filter={false}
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
                <CommandInput className="pr-8" placeholder="搜索文章或命令…" />
                {status === "loading" && showResults ? (
                    <p role="status" className="py-2.5 text-center text-xs text-muted-foreground">
                        正在加载搜索索引…
                    </p>
                ) : status === "error" && showResults ? (
                    <div className="flex items-center justify-center gap-3 py-2.5 text-xs">
                        <span role="status" className="text-muted-foreground">
                            搜索索引加载失败
                        </span>
                        <button
                            type="button"
                            className="min-h-8 text-foreground underline"
                            onClick={ensureSearchEngine}
                        >
                            重试
                        </button>
                    </div>
                ) : null}
                {showResults && status === "ready" ? (
                    <CommandEmpty>未找到匹配项</CommandEmpty>
                ) : null}
                <CommandList className="max-sm:max-h-[min(18rem,45dvh)] overscroll-contain">
                    {showResults && searchedBlogs.length > 0 ? (
                        <CommandGroup heading="博文搜索">
                            {searchedBlogs.map((blog) => (
                                <CommandItem
                                    key={blog.id}
                                    value={`blog:${blog.slug}`}
                                    onSelect={() => {
                                        onBeforeNavigate()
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
                    {showAnalyticsAction ? (
                        <CommandGroup heading="快捷操作">
                            <CommandItem
                                value="action:analytics"
                                onSelect={() => {
                                    setQuery("")
                                    onOpenAnalytics()
                                }}
                            >
                                <LineChart aria-hidden />
                                <span>全站访问趋势（PV / UV）</span>
                                <CommandShortcut className="hidden sm:inline-block">{shortcutLabel}</CommandShortcut>
                            </CommandItem>
                        </CommandGroup>
                    ) : null}
                </CommandList>
            </Command>
        </CommandDialog>
    )
}
