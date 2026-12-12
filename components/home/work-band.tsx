"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useReducedMotion } from "motion/react"
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@ui-sdk/react/dialog"
import { ArrowUpRight } from "lucide-react"
import { siteConfig } from "@/lib/config"
import { useMounted } from "@/lib/use-mounted"
import { cn } from "@/lib/utils"

function WorkTextLink({
  href,
  className,
  onPointerEnter,
  onFocus,
  children,
}: {
  href: string
  className: string
  onPointerEnter?: React.PointerEventHandler<HTMLAnchorElement>
  onFocus?: React.FocusEventHandler<HTMLAnchorElement>
  children: React.ReactNode
}) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onPointerEnter={onPointerEnter}
        onFocus={onFocus}
        className={className}
      >
        {children}
      </a>
    )
  }
  return (
    <Link
      href={href}
      onPointerEnter={onPointerEnter}
      onFocus={onFocus}
      className={className}
    >
      {children}
    </Link>
  )
}

export function WorkBand() {
  const mounted = useMounted()
  const works = siteConfig.works
  const reduce = useReducedMotion()
  const tiltRef = useRef<HTMLDivElement>(null)
  const lightboxContentRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [entered, setEntered] = useState(false)
  const [zoomIndex, setZoomIndex] = useState<number | null>(null)
  const enteredRef = useRef(false)
  const tiltAngles = useRef({ x: 0, y: 0 })

  const work = works[active] ?? works[0]
  const zoomWork = zoomIndex === null ? null : (works[zoomIndex] ?? null)

  const applyTilt = (clientX: number, clientY: number) => {
    const node = tiltRef.current
    if (!node) return
    if (reduce || !enteredRef.current) {
      node.style.transform = "rotateX(0deg) rotateY(0deg)"
      return
    }
    const { left, top, width, height } = node.getBoundingClientRect()
    if (width <= 0 || height <= 0) return
    const x = Math.min(3.5, Math.max(-3.5, (clientX - left - width / 2) / 110))
    const y = Math.min(3.5, Math.max(-3.5, (clientY - top - height / 2) / 110))
    tiltAngles.current = { x, y }
    node.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`
  }

  const select = (index: number, clientX: number, clientY: number) => {
    enteredRef.current = true
    setActive(index)
    setEntered(true)
    if (clientX !== 0 || clientY !== 0) applyTilt(clientX, clientY)
  }

  const leave = () => {
    enteredRef.current = false
    tiltAngles.current = { x: 0, y: 0 }
    setEntered(false)
    if (tiltRef.current) tiltRef.current.style.transform = "rotateX(0deg) rotateY(0deg)"
  }

  useLayoutEffect(() => {
    const tilt = tiltRef.current
    if (!tilt) return
    const pop = entered && reduce === false
    if (!pop) {
      tilt.style.transform = "rotateX(0deg) rotateY(0deg)"
      return
    }
    const { x, y } = tiltAngles.current
    tilt.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`
  }, [entered, active, reduce])

  useEffect(() => {
    if (zoomIndex === null) return
    const el = lightboxContentRef.current
    if (!el) return

    const dismiss = () => setZoomIndex(null)

    const onWheel = (e: WheelEvent) => {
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
      if (Math.abs(y - touchStartY) > 24) {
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
  }, [zoomIndex])

  const tilt = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return
    applyTilt(event.clientX, event.clientY)
  }

  if (!work) return null

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-4 sm:px-6 md:min-h-svh">
      <div
        className="grid flex-1 content-start items-start gap-y-4 md:min-h-svh md:content-stretch md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-x-10 lg:gap-x-14 xl:gap-x-16"
        onPointerMove={tilt}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") leave()
        }}
        onBlur={(event) => {
          const next = event.relatedTarget
          if (next instanceof Node && event.currentTarget.contains(next)) return
          leave()
        }}
      >
        <div className="pt-14 pb-16 sm:pt-16 md:py-16">
          <h2
            id="home-works-heading"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            作品
          </h2>

          <ul className="mt-6 border-t border-background/15 sm:mt-8 md:hidden">
            {works.map((item, index) => (
              <li
                key={item.href}
                className="flex items-center justify-between gap-4 border-b border-background/15 py-5 last:border-b-0 sm:py-6"
              >
                <WorkTextLink
                  href={item.href}
                  className="group min-w-0 flex-1 no-underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
                >
                  <h3 className="inline-flex items-center gap-1.5 text-lg font-semibold tracking-tight text-background sm:text-xl">
                    <span>{item.name}</span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-4 shrink-0 text-background/55 transition-transform duration-200 group-active:translate-x-0.5 group-active:-translate-y-0.5 motion-reduce:transition-none"
                      strokeWidth={1.5}
                    />
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-background/70">
                    {item.summary}
                  </p>
                </WorkTextLink>

                <button
                  type="button"
                  onClick={() => setZoomIndex(index)}
                  aria-label={`放大查看 ${item.name} 展示图`}
                  className="group relative block h-16 w-24 shrink-0 cursor-zoom-in overflow-hidden rounded-lg bg-background/5 ring-1 ring-background/15 transition-opacity active:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background sm:h-18 sm:w-28"
                >
                  <Image
                    src={item.image.light}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover object-top dark:hidden"
                  />
                  <Image
                    src={item.image.dark}
                    alt=""
                    fill
                    sizes="112px"
                    className="hidden object-cover object-top dark:block"
                  />
                </button>
              </li>
            ))}
          </ul>

          <ul className="mt-8 hidden md:block">
            {works.map((item, index) => {
              const selected = active === index
              return (
                <li key={item.href}>
                  <WorkTextLink
                    href={item.href}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") {
                        select(index, event.clientX, event.clientY)
                      }
                    }}
                    onFocus={() => select(index, 0, 0)}
                    className="group block origin-left py-5 no-underline outline-none transition-transform duration-200 ease-out hover:translate-y-px hover:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:py-6"
                  >
                    <h3
                      className={cn(
                        "inline-flex items-center gap-2 text-2xl font-semibold tracking-tight transition-colors duration-200 sm:text-3xl",
                        selected
                          ? "text-background"
                          : "text-background/65 group-hover:text-background",
                      )}
                    >
                      <span>{item.name}</span>
                      <ArrowUpRight
                        aria-hidden
                        className={cn(
                          "size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none",
                          selected ? "text-background/75" : "text-background/45",
                        )}
                        strokeWidth={1.5}
                      />
                    </h3>
                    <p className="mt-1 max-w-md text-sm leading-relaxed text-background/70 sm:text-base">
                      {item.summary}
                    </p>
                  </WorkTextLink>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="hidden md:flex md:items-start md:justify-center md:pt-[18svh] md:pb-16">
          <div
            className="relative w-full"
            style={{ perspective: "1200px" }}
            onPointerEnter={(event) => {
              if (event.pointerType !== "mouse") return
              if (!tiltRef.current) return
              enteredRef.current = true
              setEntered(true)
              applyTilt(event.clientX, event.clientY)
            }}
          >
            <div
              ref={tiltRef}
              className="relative transition-transform duration-200 ease-linear motion-reduce:transition-none"
            >
              <button
                type="button"
                onClick={() => setZoomIndex(active)}
                aria-label={`放大查看 ${work.name} 展示图`}
                style={{
                  width: `min(100%, calc(min(64svh, 460px) * ${(work.image.width / work.image.height).toFixed(4)}))`,
                }}
                className="group relative mx-auto block cursor-zoom-in border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-background"
              >
                <Image
                  key={`${work.href}-light`}
                  src={work.image.light}
                  alt={`${work.name} 产品展示图`}
                  width={work.image.width}
                  height={work.image.height}
                  sizes="(min-width: 1152px) 640px, 56vw"
                  className="block h-auto w-full rounded-2xl ring-1 ring-background/15 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] dark:hidden"
                />
                <Image
                  key={`${work.href}-dark`}
                  src={work.image.dark}
                  alt={`${work.name} 产品展示图`}
                  width={work.image.width}
                  height={work.image.height}
                  sizes="(min-width: 1152px) 640px, 56vw"
                  className="hidden h-auto w-full rounded-2xl ring-1 ring-background/15 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.45)] dark:block"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <Dialog
        open={zoomWork !== null}
        onOpenChange={(nextOpen) => {
          if (!nextOpen) setZoomIndex(null)
        }}
        container={mounted ? document.body : undefined}
      >
        <DialogBackdrop className="fixed inset-0 bg-black/85 backdrop-blur-xs" />
        <DialogContent
          ref={lightboxContentRef}
          className="fixed inset-0 flex h-dvh w-dvw flex-col items-center justify-center gap-3 overflow-hidden bg-transparent p-4 outline-none overscroll-none touch-none"
          onClick={() => setZoomIndex(null)}
        >
          <DialogTitle className="sr-only">
            {zoomWork ? `${zoomWork.name} 展示图` : "作品展示图"}
          </DialogTitle>
          {zoomWork && (
            <>
              <DialogClose
                aria-label="关闭大图预览"
                style={{
                  width: `min(94vw, 1360px, calc(84dvh * ${(zoomWork.image.width / zoomWork.image.height).toFixed(4)}))`,
                }}
                className="shrink-0 cursor-zoom-out border-0 bg-transparent p-0 touch-auto focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  key={`${zoomWork.href}-zoom-light`}
                  src={zoomWork.image.light}
                  alt={`${zoomWork.name} 展示图`}
                  width={zoomWork.image.width}
                  height={zoomWork.image.height}
                  sizes="(min-width: 1440px) 1360px, 94vw"
                  className="pointer-events-none block h-auto w-full rounded-xl shadow-2xl dark:hidden"
                />
                <Image
                  key={`${zoomWork.href}-zoom-dark`}
                  src={zoomWork.image.dark}
                  alt={`${zoomWork.name} 展示图`}
                  width={zoomWork.image.width}
                  height={zoomWork.image.height}
                  sizes="(min-width: 1440px) 1360px, 94vw"
                  className="pointer-events-none hidden h-auto w-full rounded-xl shadow-2xl dark:block"
                />
              </DialogClose>
              <p className="pointer-events-none text-center text-xs text-white/75 sm:text-sm">
                {zoomWork.name} · {zoomWork.summary}
              </p>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
