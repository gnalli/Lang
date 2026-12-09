"use client"

import Giscus from "@giscus/react"
import { usePathname } from "next/navigation"
import { useMemo, useSyncExternalStore } from "react"
import { useTheme } from "next-themes"

function useClientMounted() {
    return useSyncExternalStore(
        () => () => {},
        () => true,
        () => false,
    )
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

export default function Comments() {
    const pathname = usePathname()
    const { resolvedTheme } = useTheme()
    const mounted = useClientMounted()

    const theme = useMemo(
        () => (mounted ? effectiveTheme(resolvedTheme) : undefined),
        [mounted, resolvedTheme],
    )

    const giscusTheme = useMemo(() => {
        if (!mounted || typeof window === "undefined" || !theme) return undefined
        return giscusThemeUrl(theme, window.location.origin)
    }, [mounted, theme])

    if (!giscusTheme) {
        return <div id="comments" className="min-h-48" aria-busy="true" />
    }

    return (
        <Giscus
            key={pathname}
            id="comments"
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
            loading="lazy"
        />
    )
}
