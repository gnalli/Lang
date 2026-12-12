"use client"

import * as React from "react"
import { usePathname } from "next/navigation"

/** 页面顶部阅读进度条：随滚动从左向右填充（直接更新 DOM transform，避免滚动触发 React 重渲染） */
export function ScrollProgressBar() {
    const pathname = usePathname()
    const barRef = React.useRef<HTMLDivElement>(null)
    const lastProgressRef = React.useRef(-1)
    const scheduleRef = React.useRef<() => void>(() => {})

    React.useEffect(() => {
        let raf = 0

        const update = () => {
            raf = 0
            const bar = barRef.current
            if (!bar) return
            const { scrollTop, scrollHeight, clientHeight } = document.documentElement
            const max = scrollHeight - clientHeight
            const next = max > 0 ? Math.min(1, Math.max(0, scrollTop / max)) : 0
            if (next === lastProgressRef.current) return
            lastProgressRef.current = next
            bar.style.transform = `scaleX(${next})`
        }

        const scheduleUpdate = () => {
            if (raf) return
            raf = requestAnimationFrame(update)
        }
        scheduleRef.current = scheduleUpdate

        update()
        window.addEventListener("scroll", scheduleUpdate, { passive: true })
        window.addEventListener("resize", scheduleUpdate, { passive: true })

        let resizeObserver: ResizeObserver | null = null
        if (typeof ResizeObserver !== "undefined") {
            resizeObserver = new ResizeObserver(scheduleUpdate)
            resizeObserver.observe(document.documentElement)
        }

        return () => {
            scheduleRef.current = () => {}
            if (raf) cancelAnimationFrame(raf)
            window.removeEventListener("scroll", scheduleUpdate)
            window.removeEventListener("resize", scheduleUpdate)
            resizeObserver?.disconnect()
        }
    }, [])

    React.useEffect(() => {
        scheduleRef.current()
    }, [pathname])

    return (
        <div
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 z-60 h-[2px] bg-border/30"
        >
            <div
                ref={barRef}
                className="h-full w-full origin-left bg-teal-600 motion-safe:transition-transform motion-safe:duration-150 motion-safe:ease-out dark:bg-teal-400"
                style={{ transform: "scaleX(0)" }}
            />
        </div>
    )
}
