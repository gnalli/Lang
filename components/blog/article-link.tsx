import Link from "next/link"
import type { ComponentPropsWithoutRef } from "react"
import { siteConfig } from "@/lib/config"
import { cn } from "@/lib/utils"

type AnchorProps = ComponentPropsWithoutRef<"a">

const SITE_ORIGIN = new URL(siteConfig.seo.metadataBase).origin

function parseHttpUrl(href: string): URL | null {
    if (!/^https?:\/\//i.test(href) && !href.startsWith("//")) return null
    try {
        return href.startsWith("//") ? new URL(`https:${href}`) : new URL(href)
    } catch {
        return null
    }
}

/** Markdown 外链新标签打开；站内链接（路径或同源绝对 URL）当前页打开 */
export function ArticleLink({ href, children, className, ...rest }: AnchorProps) {
    if (!href) {
        return (
            <a className={cn(className)} {...rest}>
                {children}
            </a>
        )
    }

    const h = href.trim()

    if (h.startsWith("#")) {
        return (
            <a href={h} className={cn(className)} {...rest}>
                {children}
            </a>
        )
    }

    if (h.startsWith("/") && !h.startsWith("//")) {
        return (
            <Link href={h} className={cn(className)} {...rest}>
                {children}
            </Link>
        )
    }

    const parsedUrl = parseHttpUrl(h)
    if (parsedUrl && parsedUrl.origin === SITE_ORIGIN) {
        const path = `${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`
        if (path) {
            return (
                <Link href={path} className={cn(className)} {...rest}>
                    {children}
                </Link>
            )
        }
    }

    const external = parsedUrl !== null && parsedUrl.origin !== SITE_ORIGIN
    return (
        <a
            href={href}
            className={cn(className)}
            {...rest}
            {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
        >
            {children}
        </a>
    )
}
