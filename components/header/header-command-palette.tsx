"use client"

import * as React from "react"
import dynamic from "next/dynamic"

const HeaderCommandDialog = dynamic(
    () => import("./header-command-dialog").then((m) => m.HeaderCommandDialog),
    { ssr: false },
)

const HeaderAnalyticsDrawer = dynamic(
    () => import("./header-analytics-drawer").then((m) => m.HeaderAnalyticsDrawer),
    { ssr: false },
)

const HeaderSearchContext = React.createContext<{
    preload: () => void
    openPalette: (origin?: HTMLElement) => void
} | null>(null)

export function useHeaderSearch() {
    const context = React.useContext(HeaderSearchContext)
    if (!context) {
        throw new Error("useHeaderSearch must be used within HeaderSearchProvider")
    }
    return context
}

export function HeaderSearchProvider({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = React.useState(false)
    const [paletteMounted, setPaletteMounted] = React.useState(false)
    const [analyticsOpen, setAnalyticsOpen] = React.useState(false)
    const [analyticsMounted, setAnalyticsMounted] = React.useState(false)
    const returnFocus = React.useRef<HTMLElement | null>(null)

    const preload = React.useCallback(() => {
        void import("./header-command-dialog")
            .then((m) => m.preloadSearchEngine())
            .catch(() => {})
    }, [])

    const openPalette = React.useCallback(
        (origin?: HTMLElement) => {
            if (open) return
            returnFocus.current =
                origin ??
                (document.activeElement instanceof HTMLElement ? document.activeElement : null)
            setPaletteMounted(true)
            setOpen(true)
        },
        [open],
    )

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
                setOpen(false)
                setAnalyticsMounted(true)
                setAnalyticsOpen((prev) => !prev)
            }
        }

        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [openPalette])

    return (
        <HeaderSearchContext.Provider value={{ openPalette, preload }}>
            {children}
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
        </HeaderSearchContext.Provider>
    )
}
