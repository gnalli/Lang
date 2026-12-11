"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Search } from "lucide-react"
import { headerIconButtonClass } from "./nav-link-class"

const HeaderCommandDialog = dynamic(
  () => import("./header-command-dialog").then((m) => m.HeaderCommandDialog),
  { ssr: false },
)

const HeaderAnalyticsDrawer = dynamic(
  () => import("./header-analytics-drawer").then((m) => m.HeaderAnalyticsDrawer),
  { ssr: false },
)

export function HeaderSearch() {
  const [open, setOpen] = React.useState(false)
  const [paletteMounted, setPaletteMounted] = React.useState(false)
  const [analyticsOpen, setAnalyticsOpen] = React.useState(false)
  const [analyticsMounted, setAnalyticsMounted] = React.useState(false)
  const openRef = React.useRef(false)
  const returnFocus = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    openRef.current = open
  }, [open])

  const preload = React.useCallback(() => {
    void import("./header-command-dialog")
      .then((m) => m.preloadSearchEngine())
      .catch(() => {})
  }, [])

  const openPalette = React.useCallback((origin?: HTMLElement) => {
    if (openRef.current) return
    returnFocus.current =
      origin ??
      (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    setPaletteMounted(true)
    setOpen(true)
  }, [])

  const openAnalytics = React.useCallback(() => {
    returnFocus.current = null
    setOpen(false)
    setAnalyticsMounted(true)
    setAnalyticsOpen(true)
  }, [])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.repeat || event.altKey || event.shiftKey) return
      if (!(event.metaKey || event.ctrlKey)) return
      if (event.key.toLowerCase() === "k") {
        event.preventDefault()
        setAnalyticsOpen(false)
        openPalette()
        return
      }
      if (event.key === ".") {
        event.preventDefault()
        returnFocus.current = null
        setOpen(false)
        setAnalyticsMounted(true)
        setAnalyticsOpen((prev) => !prev)
      }
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openPalette])

  return (
    <>
      <button
        type="button"
        className={headerIconButtonClass}
        aria-label="搜索"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") preload()
        }}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible")) preload()
        }}
        onClick={(event) => openPalette(event.currentTarget)}
      >
        <Search className="size-4" strokeWidth={1.75} aria-hidden />
      </button>
      {paletteMounted ? (
        <HeaderCommandDialog
          open={open}
          onOpenChange={setOpen}
          onOpenAnalytics={openAnalytics}
          returnFocusRef={returnFocus}
        />
      ) : null}
      {analyticsMounted ? (
        <HeaderAnalyticsDrawer open={analyticsOpen} onOpenChange={setAnalyticsOpen} />
      ) : null}
    </>
  )
}
