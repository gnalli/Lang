"use client"

import Giscus from "@giscus/react"
import { usePathname } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"
import { preconnect } from "react-dom"
import { useTheme } from "next-themes"
import { useMounted } from "@/lib/use-mounted"
import { cn } from "@/lib/utils"

const GISCUS_ORIGIN = "https://giscus.app"
const DEFAULT_MIN_HEIGHT = 360
const MIN_CACHED_HEIGHT = 330
const MAX_CACHED_HEIGHT = 1200
const PRELOAD_ROOT_MARGIN = "900px 0px"
const READY_FALLBACK_MS = 8000

function heightCacheKey(pathname: string) {
    return `giscus-height:${pathname}`
}

function clampHeight(height: number) {
    return Math.min(MAX_CACHED_HEIGHT, Math.max(MIN_CACHED_HEIGHT, Math.round(height)))
}

function readCachedHeight(pathname: string): number {
    try {
        const raw = window.sessionStorage.getItem(heightCacheKey(pathname))
        if (!raw) return DEFAULT_MIN_HEIGHT
        const parsed = Number(raw)
        if (!Number.isFinite(parsed) || parsed <= 0) return DEFAULT_MIN_HEIGHT
        return clampHeight(parsed)
    } catch {
        return DEFAULT_MIN_HEIGHT
    }
}

function writeCachedHeight(pathname: string, height: number) {
    try {
        window.sessionStorage.setItem(heightCacheKey(pathname), String(clampHeight(height)))
    } catch {
        // Ignore sessionStorage restrictions (e.g. private mode or full quota)
    }
}

function effectiveTheme(resolvedTheme?: string) {
    if (resolvedTheme === "dark" || resolvedTheme === "light") {
        return resolvedTheme
    }
    if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
        return "dark"
    }
    return "light"
}

function giscusThemeUrl(theme: "light" | "dark", origin: string) {
    return theme === "dark"
        ? `${origin}/giscus/site-dark.css`
        : `${origin}/giscus/site-light.css`
}

function CommentsSkeleton({ hidden = false }: { hidden?: boolean }) {
    return (
        <div
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-x-0 top-0 space-y-5 transition-opacity duration-300 motion-reduce:transition-none",
                hidden ? "opacity-0" : "opacity-100",
            )}
        >
            <div className="flex flex-col items-center gap-2.5 animate-pulse motion-reduce:animate-none">
                <div className="h-4 w-24 rounded-full bg-muted/55" />
                <div className="h-7 w-16 rounded-full bg-muted/40" />
            </div>

            <div className="overflow-hidden rounded-lg border border-border bg-muted/20 animate-pulse motion-reduce:animate-none">
                <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
                    <div className="flex gap-3">
                        <div className="h-4 w-12 rounded bg-muted/55" />
                        <div className="h-4 w-12 rounded bg-muted/40" />
                    </div>
                    <div className="h-4 w-20 rounded bg-muted/40" />
                </div>
                <div className="p-3">
                    <div className="h-28 w-full rounded-md bg-muted/40" />
                </div>
                <div className="flex items-center justify-between border-t border-border px-4 py-2.5">
                    <div className="h-3.5 w-32 rounded bg-muted/40" />
                    <div className="h-8 w-20 rounded-md bg-muted/55" />
                </div>
            </div>
        </div>
    )
}

function CommentsInner({
    pathname,
    giscusTheme,
}: {
    pathname: string
    giscusTheme: string
}) {
    const containerRef = useRef<HTMLDivElement>(null)
    const [reservedHeight] = useState(() => readCachedHeight(pathname))
    const [shouldLoad, setShouldLoad] = useState(false)
    const [ready, setReady] = useState(false)

    useEffect(() => {
        if (shouldLoad) return
        const target = containerRef.current
        if (!target) return

        if (typeof IntersectionObserver === "undefined") {
            const rafId = window.requestAnimationFrame(() => setShouldLoad(true))
            return () => window.cancelAnimationFrame(rafId)
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries.some((entry) => entry.isIntersecting)) {
                    setShouldLoad(true)
                    observer.disconnect()
                }
            },
            { rootMargin: PRELOAD_ROOT_MARGIN },
        )

        observer.observe(target)
        return () => observer.disconnect()
    }, [shouldLoad])

    useEffect(() => {
        if (!shouldLoad) return

        let fallbackTimer = window.setTimeout(() => {
            setReady(true)
        }, READY_FALLBACK_MS)

        const onMessage = (event: MessageEvent) => {
            if (event.origin !== GISCUS_ORIGIN) return
            if (typeof event.data !== "object" || !event.data || !("giscus" in event.data)) {
                return
            }

            const giscus = (
                event.data as { giscus?: { resizeHeight?: unknown; error?: unknown } }
            ).giscus

            if (
                typeof giscus?.resizeHeight === "number" &&
                Number.isFinite(giscus.resizeHeight) &&
                giscus.resizeHeight > 0
            ) {
                writeCachedHeight(pathname, giscus.resizeHeight)
                if (fallbackTimer) {
                    window.clearTimeout(fallbackTimer)
                    fallbackTimer = 0
                }
                setReady(true)
                return
            }

            if (
                typeof giscus?.error === "string" &&
                !giscus.error.includes("Discussion not found")
            ) {
                if (fallbackTimer) {
                    window.clearTimeout(fallbackTimer)
                    fallbackTimer = 0
                }
                setReady(true)
            }
        }

        window.addEventListener("message", onMessage)
        return () => {
            window.removeEventListener("message", onMessage)
            if (fallbackTimer) {
                window.clearTimeout(fallbackTimer)
            }
        }
    }, [pathname, shouldLoad])

    return (
        <div
            ref={containerRef}
            id="comments"
            className="relative w-full"
            style={ready ? undefined : { minHeight: reservedHeight }}
            aria-busy={!ready}
        >
            <CommentsSkeleton hidden={ready} />
            {shouldLoad ? (
                <div
                    className={cn(
                        "transition-opacity duration-300 motion-reduce:transition-none",
                        ready ? "opacity-100" : "opacity-0",
                    )}
                >
                    <Giscus
                        key={pathname}
                        repo="gnalli/Lang"
                        repoId="R_kgDOR4-pxA"
                        category="General"
                        categoryId="DIC_kwDOR4-pxM4C59xP"
                        mapping="pathname"
                        strict="1"
                        reactionsEnabled="1"
                        emitMetadata="0"
                        inputPosition="top"
                        theme={giscusTheme}
                        lang="zh-CN"
                        loading="eager"
                    />
                </div>
            ) : null}
        </div>
    )
}

export default function Comments() {
    preconnect(GISCUS_ORIGIN)

    const pathname = usePathname()
    const { resolvedTheme } = useTheme()
    const mounted = useMounted()

    const theme = useMemo(
        () => (mounted ? effectiveTheme(resolvedTheme) : undefined),
        [mounted, resolvedTheme],
    )

    const giscusTheme = useMemo(() => {
        if (!mounted || typeof window === "undefined" || !theme) return undefined
        return giscusThemeUrl(theme, window.location.origin)
    }, [mounted, theme])

    if (!giscusTheme) {
        return (
            <div
                id="comments"
                className="relative w-full"
                style={{ minHeight: DEFAULT_MIN_HEIGHT }}
                aria-busy="true"
            >
                <CommentsSkeleton />
            </div>
        )
    }

    return <CommentsInner key={pathname} pathname={pathname} giscusTheme={giscusTheme} />
}
