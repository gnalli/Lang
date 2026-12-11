"use client"

import * as React from "react"
import { useSyncExternalStore } from "react"
import { readSiteHeaderHeightPx } from "@/lib/site-header-offset"

/** 与 `SITE_HEADER_OFFSET.headingScrollMargin` / 顶栏 sticky 对齐 */
function useSiteHeaderScrollOffsetPx() {
    return useSyncExternalStore(
        (onStoreChange) => {
            window.addEventListener("resize", onStoreChange)
            return () => window.removeEventListener("resize", onStoreChange)
        },
        () => readSiteHeaderHeightPx(),
        () => 64,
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

        const resolveElements = () =>
            ids
                .map((id) => document.getElementById(id))
                .filter((el): el is HTMLElement => el !== null)

        const resolvedElements = resolveElements()
        if (resolvedElements.length === 0) {
            return
        }

        let raf = 0

        const update = () => {
            let next: string | null = resolvedElements[0]!.id
            const reachedBottom =
                document.documentElement.scrollHeight > window.innerHeight &&
                window.scrollY + window.innerHeight >=
                    document.documentElement.scrollHeight - 2
            if (reachedBottom) {
                next = resolvedElements[resolvedElements.length - 1]!.id
            } else {
                for (const el of resolvedElements) {
                    if (el.getBoundingClientRect().top <= scrollOffsetPx + 2) {
                        next = el.id
                    }
                }
            }
            setActiveId((prev) => (prev === next ? prev : next))
        }

        const onScrollOrResize = () => {
            cancelAnimationFrame(raf)
            raf = requestAnimationFrame(update)
        }

        update()
        window.addEventListener("scroll", onScrollOrResize, { passive: true })
        window.addEventListener("resize", onScrollOrResize)

        return () => {
            cancelAnimationFrame(raf)
            window.removeEventListener("scroll", onScrollOrResize)
            window.removeEventListener("resize", onScrollOrResize)
        }
    }, [ids, scrollOffsetPx])

    if (ids.length === 0) return null
    return activeId && ids.includes(activeId) ? activeId : (ids[0] ?? null)
}
