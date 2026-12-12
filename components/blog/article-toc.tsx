"use client"

import * as React from "react"
import { useSyncExternalStore } from "react"
import { readSiteHeaderHeightPx } from "@/lib/site-header-offset"

/** 与 `SITE_HEADER_OFFSET.headingScrollMargin` / 顶栏 sticky 对齐 */
let cachedHeaderHeightPx: number | null = null

function getHeaderHeightSnapshot(): number {
    if (cachedHeaderHeightPx === null) {
        cachedHeaderHeightPx = readSiteHeaderHeightPx()
    }
    return cachedHeaderHeightPx
}

function subscribeHeaderHeight(onStoreChange: () => void) {
    let raf = 0
    const update = () => {
        raf = 0
        const next = readSiteHeaderHeightPx()
        if (next !== cachedHeaderHeightPx) {
            cachedHeaderHeightPx = next
            onStoreChange()
        }
    }
    const onResize = () => {
        if (raf !== 0) return
        raf = requestAnimationFrame(update)
    }
    window.addEventListener("resize", onResize, { passive: true })
    return () => {
        cancelAnimationFrame(raf)
        window.removeEventListener("resize", onResize)
    }
}

function useSiteHeaderScrollOffsetPx() {
    return useSyncExternalStore(
        subscribeHeaderHeight,
        getHeaderHeightSnapshot,
        () => 56,
    )
}

export function useActiveTocId(ids: string[]) {
    const scrollOffsetPx = useSiteHeaderScrollOffsetPx()
    const [activeId, setActiveId] = React.useState<string | null>(() =>
        ids.length > 0 ? ids[0]! : null,
    )

    React.useEffect(() => {
        if (ids.length === 0) {
            return
        }

        const resolvedElements = ids
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)

        if (resolvedElements.length === 0) {
            return
        }

        let raf = 0

        const update = () => {
            raf = 0
            let next: string | null = resolvedElements[0]!.id
            const docEl = document.documentElement
            const reachedBottom =
                docEl.scrollHeight > window.innerHeight &&
                window.scrollY + window.innerHeight >= docEl.scrollHeight - 2
            if (reachedBottom) {
                next = resolvedElements[resolvedElements.length - 1]!.id
            } else {
                const threshold = scrollOffsetPx + 2
                for (const el of resolvedElements) {
                    if (el.getBoundingClientRect().top <= threshold) {
                        next = el.id
                    }
                }
            }
            setActiveId((prev) => (prev === next ? prev : next))
        }

        const onScrollOrResize = () => {
            if (raf !== 0) return
            raf = requestAnimationFrame(update)
        }

        update()
        window.addEventListener("scroll", onScrollOrResize, { passive: true })
        window.addEventListener("resize", onScrollOrResize, { passive: true })

        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScrollOrResize)
            window.removeEventListener("resize", onScrollOrResize)
        }
    }, [ids, scrollOffsetPx])

    if (ids.length === 0) return null
    return activeId && ids.includes(activeId) ? activeId : (ids[0] ?? null)
}
