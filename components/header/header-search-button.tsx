"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { Search } from "lucide-react"
import { analyticsDrawerController } from "@/lib/analytics-drawer-controller"
import { headerIconButtonClass } from "./nav-link-class"

const HeaderCommandDialog = dynamic(
  () => import("./header-command-dialog").then((m) => m.HeaderCommandDialog),
  { ssr: false },
)

const DIALOG_SELECTOR = '[role="dialog"]:not([hidden]), [role="alertdialog"]:not([hidden])'

export function HeaderSearch() {
  const [open, setOpen] = React.useState(false)
  const [paletteMounted, setPaletteMounted] = React.useState(false)
  const [suppressFinalFocus, setSuppressFinalFocus] = React.useState(false)
  const openRef = React.useRef(false)
  const pendingAnalyticsRef = React.useRef(false)
  const returnFocus = React.useRef<HTMLElement | null>(null)

  React.useEffect(() => {
    openRef.current = open
  }, [open])

  const setPaletteOpen = React.useCallback((next: boolean) => {
    openRef.current = next
    setOpen(next)
  }, [])

  const preload = React.useCallback(() => {
    void import("./header-command-dialog")
      .then((m) => m.preloadSearchEngine())
      .catch(() => {})
  }, [])

  const openPalette = React.useCallback(
    (origin?: HTMLElement) => {
      if (openRef.current) return
      const activeEl =
        origin ??
        (document.activeElement instanceof HTMLElement ? document.activeElement : null)
      returnFocus.current =
        activeEl && !activeEl.closest('[data-slot="drawer-content"]') ? activeEl : null
      pendingAnalyticsRef.current = false
      setSuppressFinalFocus(false)
      setPaletteMounted(true)
      setPaletteOpen(true)
    },
    [setPaletteOpen],
  )

  const openAnalyticsFromPalette = React.useCallback(() => {
    returnFocus.current = null
    setSuppressFinalFocus(true)
    pendingAnalyticsRef.current = true
    setPaletteOpen(false)
  }, [setPaletteOpen])

  const handlePaletteNavigate = React.useCallback(() => {
    returnFocus.current = null
    setSuppressFinalFocus(true)
    pendingAnalyticsRef.current = false
    setPaletteOpen(false)
  }, [setPaletteOpen])

  const handlePaletteAfterClose = React.useCallback(() => {
    setSuppressFinalFocus(false)
    if (!pendingAnalyticsRef.current) return
    pendingAnalyticsRef.current = false
    void analyticsDrawerController.open()
  }, [])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing ||
        event.altKey ||
        event.shiftKey
      ) {
        return
      }
      if (!(event.metaKey || event.ctrlKey)) return

      const isK = event.key.toLowerCase() === "k"
      const isPeriod = event.key === "." || event.code === "Period"
      if (!isK && !isPeriod) return

      const hasForeignModal =
        !openRef.current &&
        !analyticsDrawerController.isOpen() &&
        Boolean(document.querySelector(DIALOG_SELECTOR))
      if (hasForeignModal) return

      event.preventDefault()

      if (isK) {
        analyticsDrawerController.close()
        if (openRef.current) {
          setPaletteOpen(false)
        } else {
          openPalette()
        }
        return
      }

      if (openRef.current) {
        openAnalyticsFromPalette()
        return
      }
      returnFocus.current = null
      analyticsDrawerController.toggle()
    }

    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openPalette, openAnalyticsFromPalette, setPaletteOpen])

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
          onOpenChange={setPaletteOpen}
          onOpenAnalytics={openAnalyticsFromPalette}
          onBeforeNavigate={handlePaletteNavigate}
          onAfterClose={handlePaletteAfterClose}
          suppressFinalFocus={suppressFinalFocus}
          returnFocusRef={returnFocus}
        />
      ) : null}
    </>
  )
}
