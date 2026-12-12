"use client"

import * as React from "react"
import { TextAlignStart } from "lucide-react"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { ArticleTocFumadocs } from "@/components/blog/article-toc-fumadocs"
import type { TocItem } from "@/lib/extract-toc"
import { formatTocLabel } from "@/lib/extract-toc"
import { useMounted } from "@/lib/use-mounted"
import { cn } from "@/lib/utils"

const DRAWER_TITLE = "本页目录"
const MIN_PX = 192 // 12rem，偏窄下限
const MAX_REM = 22

let measureCanvas: HTMLCanvasElement | null = null

/** 仅按目录文本与「本页目录」估算原始宽度（不含视口上限裁剪） */
function measureTocRawWidthPx(items: TocItem[]): number {
  if (typeof document === "undefined") {
    return MIN_PX
  }
  if (items.length === 0) {
    return Math.max(MIN_PX, 200)
  }

  measureCanvas ??= document.createElement("canvas")
  const ctx = measureCanvas.getContext("2d")
  if (!ctx) {
    return 280
  }

  const minDepth = Math.min(...items.map((i) => i.depth))
  ctx.font =
    '500 13.6px ui-sans-serif, system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif'
  let maxInner = 0
  for (const item of items) {
    const indentPx = Math.max(0, item.depth - minDepth) * 12
    const label = formatTocLabel(item.text)
    maxInner = Math.max(maxInner, indentPx + ctx.measureText(label).width)
  }

  ctx.font =
    '500 0.875rem ui-sans-serif, system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif'
  const titleW = ctx.measureText(DRAWER_TITLE).width

  // 左右 px-4 + nav 右侧 pr-2
  const horizontalPad = 32 + 32 + 8
  return Math.max(Math.ceil(Math.max(maxInner, titleW) + horizontalPad), MIN_PX)
}

function clampTocDrawerWidthPx(rawWidth: number): number {
  if (typeof window === "undefined") {
    return MIN_PX
  }
  const maxCap = Math.min(window.innerWidth * 0.88, MAX_REM * 16)
  return Math.min(Math.max(rawWidth, MIN_PX), maxCap)
}

function useTocDrawerWidth(items: TocItem[]) {
  const [widthPx, setWidthPx] = React.useState(MIN_PX)
  const rawWidthRef = React.useRef(MIN_PX)

  React.useLayoutEffect(() => {
    rawWidthRef.current = measureTocRawWidthPx(items)
    const update = () =>
      setWidthPx((prev) => {
        const next = clampTocDrawerWidthPx(rawWidthRef.current)
        return prev === next ? prev : next
      })
    update()
    window.addEventListener("resize", update, { passive: true })
    return () => window.removeEventListener("resize", update)
  }, [items])

  return widthPx
}

export function ArticleTocMobileFab({ items }: { items: TocItem[] }) {
  const [open, setOpen] = React.useState(false)
  const [navigating, setNavigating] = React.useState(false)
  const mounted = useMounted()
  const pendingHeading = React.useRef<string | null>(null)
  const scrollContainerRef = React.useRef<HTMLDivElement>(null)
  const drawerWidthPx = useTocDrawerWidth(items)

  React.useEffect(() => {
    if (!open) return
    const mq = window.matchMedia("(min-width: 1024px)")
    const closeIfDesktop = () => {
      if (mq.matches) setOpen(false)
    }
    closeIfDesktop()
    mq.addEventListener("change", closeIfDesktop)
    return () => mq.removeEventListener("change", closeIfDesktop)
  }, [open])

  const handleOpenChange = React.useCallback((nextOpen: boolean) => {
    if (nextOpen) {
      pendingHeading.current = null
      setNavigating(false)
    }
    setOpen(nextOpen)
  }, [])

  if (items.length === 0) {
    return null
  }

  return (
    <div
      className={cn(
        // 右侧垂直居中。滑动时底栏显隐会改变视口高度，top:50% 会跟着抖；改用 50svh（小视口高度）相对更稳
        "fixed right-0 top-[50svh] z-40 -translate-y-1/2 lg:hidden",
      )}
    >
      <div className="pr-[env(safe-area-inset-right,0px)]">
        <Drawer
          container={mounted ? document.body : undefined}
          swipeDirection="right"
          open={open}
          onOpenChange={handleOpenChange}
          onOpenChangeComplete={(nextOpen) => {
            if (nextOpen) return
            setNavigating(false)
            const id = pendingHeading.current
            pendingHeading.current = null
            if (!id) return
            const heading = document.getElementById(id)
            if (!heading) return
            history.replaceState(history.state, "", "#" + encodeURIComponent(id))
            heading.tabIndex = -1
            heading.focus({ preventScroll: true })
            heading.scrollIntoView({ block: "start", behavior: "instant" })
          }}
        >
          <DrawerTrigger
            render={
              <button
                type="button"
                className={cn(
                  "flex h-11 w-10 items-center justify-center touch-manipulation",
                  "rounded-l-full rounded-r-none",
                  "border border-r-0 border-border/40",
                  "bg-background/50 text-muted-foreground/50",
                  "backdrop-blur-[3px]",
                  "transition-[color,background-color,border-color] duration-200",
                  "hover:border-border/55 hover:bg-background/75 hover:text-muted-foreground/75",
                  "active:bg-muted/40 active:text-muted-foreground/90",
                  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring/30",
                )}
                aria-label="打开文章目录"
              />
            }
          >
            <TextAlignStart className="size-4 stroke-[1.75]" aria-hidden />
          </DrawerTrigger>
          <DrawerContent
            finalFocus={navigating ? "none" : undefined}
            overlayClassName="bg-black/80"
            className={cn(
              "flex h-dvh max-h-dvh min-h-0 flex-col gap-0 border-0 p-0 outline-none ring-0 ring-offset-0",
              "bg-popover overflow-hidden rounded-l-xl rounded-r-none [--drawer-inset:0px]",
              "shadow-[-12px_0_40px_-8px_rgba(0,0,0,0.45)]",
              "pt-[max(0.5rem,env(safe-area-inset-top))] pb-[env(safe-area-inset-bottom,0px)]",
            )}
            style={{ width: drawerWidthPx }}
          >
            <DrawerHeader className="shrink-0 border-b border-border/50 px-4 pb-3 pt-2 text-left">
              <DrawerTitle>{DRAWER_TITLE}</DrawerTitle>
            </DrawerHeader>
            <div
              ref={scrollContainerRef}
              className="min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-4 pb-6 pt-2"
            >
              <ArticleTocFumadocs
                items={items}
                subItemsVisibility="always"
                scrollable={false}
                scrollContainerRef={scrollContainerRef}
                onItemNavigate={(id) => {
                  if (!open) return
                  pendingHeading.current = id
                  setNavigating(true)
                  setOpen(false)
                }}
              />
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </div>
  )
}
