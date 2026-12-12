"use client"

import * as React from "react"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@ui-sdk/react/dialog"
import { getProxiedImageSrcForBrowser } from "@/lib/proxied-image-src"
import { useMounted } from "@/lib/use-mounted"
import { cn } from "@/lib/utils"

function normalizeImgSrc(src: React.ComponentPropsWithoutRef<"img">["src"]): string {
  if (typeof src === "string") return src.trim()
  if (src == null) return ""
  return String(src)
}

/** MDX `img`：基于 ui-sdk Dialog 原生 Top Layer 预览；滚轮 / 滑动结束预览（不滚后面页面） */
export function ArticleZoomableImage(
  props: React.ComponentPropsWithoutRef<"img">,
) {
  const { className, src, alt, title, id, style, width, height, ...rest } = props
  const [open, setOpen] = React.useState(false)
  const mounted = useMounted()
  const contentRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const el = contentRef.current
    if (!el) return

    const dismiss = () => setOpen(false)

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      e.preventDefault()
      dismiss()
    }

    let touchStartY = 0
    let multiTouch = false
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        multiTouch = true
        return
      }
      multiTouch = false
      touchStartY = e.touches[0]?.clientY ?? 0
    }
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        multiTouch = true
        return
      }
      if (multiTouch || (window.visualViewport?.scale ?? 1) > 1.01) return
      const y = e.touches[0]?.clientY
      if (y === undefined) return
      if (Math.abs(y - touchStartY) > 20) {
        if (e.cancelable) e.preventDefault()
        dismiss()
      }
    }
    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length === 0) multiTouch = false
    }

    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("touchstart", onTouchStart, {
      passive: true,
      capture: true,
    })
    el.addEventListener("touchmove", onTouchMove, {
      passive: false,
      capture: true,
    })
    el.addEventListener("touchend", onTouchEnd, { passive: true, capture: true })
    el.addEventListener("touchcancel", onTouchEnd, { passive: true, capture: true })

    return () => {
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("touchstart", onTouchStart, true)
      el.removeEventListener("touchmove", onTouchMove, true)
      el.removeEventListener("touchend", onTouchEnd, true)
      el.removeEventListener("touchcancel", onTouchEnd, true)
    }
  }, [open])

  const srcStr = normalizeImgSrc(src)
  if (!srcStr) {
    return null
  }

  /** 同源代理，避免浏览器对 CDN 直链的 403/CORS 与 curl 不一致 */
  const displaySrc = getProxiedImageSrcForBrowser(srcStr)
  const label = alt?.trim() ? `查看大图：${alt}` : "查看大图"

  return (
    <Dialog
      open={open}
      onOpenChange={setOpen}
      container={mounted ? document.body : undefined}
    >
      <DialogTrigger
        aria-label={label}
        className="inline-block max-w-full border-0 bg-transparent p-0 align-middle focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          {...rest}
          id={id}
          style={style}
          width={width}
          height={height}
          src={displaySrc}
          alt={alt ?? ""}
          title={title}
          className={cn(
            "cursor-zoom-in transition-opacity hover:opacity-95",
            className,
          )}
          loading="lazy"
          decoding="async"
        />
      </DialogTrigger>
      <DialogBackdrop className="fixed inset-0 bg-black/80 backdrop-blur-[1px]" />
      <DialogContent
        ref={contentRef}
        className="fixed inset-0 flex h-dvh w-dvw flex-col items-center justify-center overflow-hidden bg-transparent p-3 outline-none overscroll-none touch-none"
        onClick={(e) => {
          e.stopPropagation()
          setOpen(false)
        }}
      >
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <DialogClose
          aria-label="点击关闭大图"
          className="max-h-[min(85dvh,100%)] max-w-full shrink-0 cursor-zoom-out border-0 bg-transparent p-0 touch-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          onClick={(e) => e.stopPropagation()}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            {...rest}
            src={displaySrc}
            alt={alt ?? ""}
            className="pointer-events-none max-h-[min(85dvh,100%)] w-auto max-w-full rounded-md object-contain"
            decoding="async"
            fetchPriority="high"
            loading="eager"
          />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
