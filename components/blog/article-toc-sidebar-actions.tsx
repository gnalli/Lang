"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowUp, CheckIcon, CopyIcon, Gift } from "lucide-react"
import { copyTextToClipboard } from "@/components/blog/clipboard"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"
import { ARTICLE_TOC_LINE_BASE_PX } from "@/components/blog/article-toc-fumadocs"
import { siteConfig } from "@/lib/config"
import { cn } from "@/lib/utils"

function ArticleTocDivider({ className }: { className?: string }) {
    return (
        <div
            className={cn("py-1", className)}
            style={{ paddingInlineStart: `${ARTICLE_TOC_LINE_BASE_PX}px` }}
            aria-hidden
        >
            <svg
                viewBox="0 0 88 10"
                className="h-2.5 w-20 text-border/80"
                fill="none"
            >
                <path
                    d="M0 5 C10 1.5 18 8.5 28 5 S46 1.5 56 5 S70 8.5 80 5 S86 7 88 5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    )
}

function TocActionButton({
    label,
    onClick,
    children,
}: {
    label: string
    onClick: () => void
    children: React.ReactNode
}) {
    return (
        <div className="group/toc-action relative flex flex-col items-center">
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-foreground"
                aria-label={label}
                onClick={onClick}
            >
                {children}
            </Button>
            <span
                aria-hidden="true"
                className={cn(
                    "pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[0.625rem] leading-none text-muted-foreground",
                    "opacity-0 transition-opacity duration-200 ease-out",
                    "group-hover/toc-action:opacity-100",
                )}
            >
                {label}
            </span>
        </div>
    )
}

function DonateQrSlot({
    src,
    alt,
    placeholderLabel,
}: {
    src?: string
    alt: string
    placeholderLabel: string
}) {
    if (src) {
        return (
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-border/60 bg-background">
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="10rem"
                    className="object-contain p-1"
                />
            </div>
        )
    }

    return (
        <div
            className="flex aspect-square w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed border-border/70 bg-muted/25 px-2 text-center"
            aria-hidden
        >
            <span className="text-[0.625rem] leading-snug text-muted-foreground/70">
                {placeholderLabel}
            </span>
        </div>
    )
}

function TocDonateButton() {
    const { message, wechatImage, alipayImage } = siteConfig.donate
    const [open, setOpen] = React.useState(false)
    const [hovered, setHovered] = React.useState(false)
    const [hoverSuppressed, setHoverSuppressed] = React.useState(false)
    const [placeBelow, setPlaceBelow] = React.useState(false)
    const rootRef = React.useRef<HTMLDivElement>(null)
    const visible = open || (hovered && !hoverSuppressed)

    const updatePlacement = React.useCallback(() => {
        const rect = rootRef.current?.getBoundingClientRect()
        if (!rect) return
        setPlaceBelow(rect.top < 320)
    }, [])

    React.useEffect(() => {
        if (!visible) return
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false)
                setHoverSuppressed(true)
            }
        }
        const onPointerDown = (event: PointerEvent) => {
            if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
                setOpen(false)
                setHovered(false)
                setHoverSuppressed(false)
            }
        }
        document.addEventListener("keydown", onKeyDown)
        document.addEventListener("pointerdown", onPointerDown)
        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.removeEventListener("pointerdown", onPointerDown)
        }
    }, [visible])

    return (
        <div
            ref={rootRef}
            className="relative flex flex-col items-center"
            onPointerEnter={(event) => {
                updatePlacement()
                if (event.pointerType === "mouse") {
                    setHoverSuppressed(false)
                    setHovered(true)
                }
            }}
            onPointerLeave={(event) => {
                if (event.pointerType === "mouse") {
                    setHovered(false)
                    setHoverSuppressed(false)
                }
            }}
        >
            <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-foreground"
                aria-label="打赏"
                aria-expanded={visible}
                onClick={() => {
                    updatePlacement()
                    if (open) {
                        setOpen(false)
                        setHoverSuppressed(true)
                    } else {
                        setHoverSuppressed(false)
                        setOpen(true)
                    }
                }}
            >
                <Gift className="size-3.5 shrink-0" aria-hidden />
            </Button>
            <span
                aria-hidden="true"
                className={cn(
                    "pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap text-[0.625rem] leading-none text-muted-foreground",
                    "opacity-0 transition-opacity duration-200 ease-out",
                    visible && "opacity-100",
                )}
            >
                好活当赏
            </span>
            <div
                aria-hidden={!visible}
                className={cn(
                    "pointer-events-none absolute right-0 z-50 w-[min(21rem,calc(100vw-2rem))]",
                    placeBelow ? "top-full pt-2" : "bottom-full pb-2",
                    "opacity-0 transition-opacity duration-200 ease-out",
                    visible && "pointer-events-auto opacity-100",
                )}
            >
                <div className="overflow-hidden rounded-xl border border-border/70 bg-card px-4 pb-4 pt-3 shadow-lg">
                    <p className="mb-3 text-left text-xs text-muted-foreground">
                        {message}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                        <DonateQrSlot
                            src={wechatImage}
                            alt="微信赞赏码"
                            placeholderLabel="微信收款码"
                        />
                        <DonateQrSlot
                            src={alipayImage}
                            alt="支付宝收款码"
                            placeholderLabel="支付宝收款码"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

type Props = {
    slug: string
    className?: string
}

export function ArticleTocSidebarActions({ slug, className }: Props) {
    const [copied, setCopied] = React.useState(false)
    const copiedTimerRef = React.useRef<number | null>(null)

    React.useEffect(() => {
        return () => {
            if (copiedTimerRef.current !== null) {
                window.clearTimeout(copiedTimerRef.current)
            }
        }
    }, [])

    const scrollToTop = React.useCallback(() => {
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
        ).matches
        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
        })
    }, [])

    const copyMarkdown = React.useCallback(async () => {
        const fetchText = async () => {
            const response = await fetch(
                `/api/blog/${encodeURIComponent(slug)}/raw`,
            )
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`)
            }
            const text = await response.text()
            if (!text) {
                throw new Error("Empty markdown")
            }
            return text
        }

        const textPromise = fetchText()

        try {
            if (
                typeof ClipboardItem !== "undefined" &&
                typeof navigator.clipboard?.write === "function"
            ) {
                await navigator.clipboard.write([
                    new ClipboardItem({
                        "text/plain": textPromise.then(
                            (text) => new Blob([text], { type: "text/plain" }),
                        ),
                    }),
                ])
            } else {
                const text = await textPromise
                const ok = await copyTextToClipboard(text)
                if (!ok) throw new Error("Clipboard write failed")
            }
        } catch {
            try {
                const text = await textPromise
                const ok = await copyTextToClipboard(text)
                if (!ok) throw new Error("Clipboard fallback failed")
            } catch {
                toast.error("复制 Markdown 失败")
                return
            }
        }

        toast.success("Markdown 原文已复制")

        setCopied(true)
        if (copiedTimerRef.current !== null) {
            window.clearTimeout(copiedTimerRef.current)
        }
        copiedTimerRef.current = window.setTimeout(() => {
            setCopied(false)
            copiedTimerRef.current = null
        }, 2000)
    }, [slug])

    return (
        <div className={cn("mt-3", className)}>
            <ArticleTocDivider className="mb-3" />
            <div className="flex items-start gap-2 pb-4">
                <TocActionButton label="回到顶部" onClick={scrollToTop}>
                    <ArrowUp className="size-3.5 shrink-0" aria-hidden />
                </TocActionButton>
                <TocActionButton
                    label={copied ? "已复制" : "复制"}
                    onClick={() => void copyMarkdown()}
                >
                    {copied ? (
                        <CheckIcon className="size-3.5 shrink-0" aria-hidden />
                    ) : (
                        <CopyIcon className="size-3.5 shrink-0" aria-hidden />
                    )}
                </TocActionButton>
                <TocDonateButton /> 
            </div>
        </div>
    )
}
