"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { readSiteHeaderHeightPx } from "@/lib/site-header-offset"
import { cn } from "@/lib/utils"

type SurfaceState = {
  scrolled: boolean
  home: boolean
  ink: boolean
}

const INITIAL_STATE: SurfaceState = { scrolled: false, home: false, ink: false }

/** 顶部透明。首页滚动后用和当前区块相同的实色，其它页面才加毛玻璃。 */
export function HeaderSurface({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [state, setState] = React.useState<SurfaceState>(INITIAL_STATE)

  React.useEffect(() => {
    let headerPx = readSiteHeaderHeightPx()
    let rafId = 0
    const inkBands = [...document.querySelectorAll("[data-home-ink]")]
    const isHomePage =
      pathname === "/" || document.querySelector("[data-home-hero]") != null

    const compute = () => {
      rafId = 0
      const scrolled = window.scrollY > 8
      const probe = headerPx + 1
      const ink =
        scrolled &&
        isHomePage &&
        inkBands.some((band) => {
          const rect = band.getBoundingClientRect()
          return rect.top < probe && rect.bottom > probe
        })
      setState((prev) =>
        prev.scrolled === scrolled && prev.home === isHomePage && prev.ink === ink
          ? prev
          : { scrolled, home: isHomePage, ink },
      )
    }

    const schedule = () => {
      if (rafId) return
      rafId = window.requestAnimationFrame(compute)
    }

    const onResize = () => {
      headerPx = readSiteHeaderHeightPx()
      schedule()
    }

    compute()
    window.addEventListener("scroll", schedule, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId)
      window.removeEventListener("scroll", schedule)
      window.removeEventListener("resize", onResize)
    }
  }, [pathname])

  const { scrolled, home, ink } = state

  return (
    <header
      data-scrolled={scrolled || undefined}
      data-ink={ink || undefined}
      className={cn(
        "sticky top-0 z-50 h-(--site-header-height) w-full border-b transition-[background-color,border-color] duration-300 motion-reduce:transition-none",
        !scrolled
          ? "border-transparent bg-transparent"
          : home
            ? ink
              ? "border-transparent bg-foreground"
              : "border-transparent bg-background"
            : "border-border/70 bg-background/70 backdrop-blur-md supports-backdrop-filter:bg-background/60",
      )}
    >
      {children}
    </header>
  )
}
