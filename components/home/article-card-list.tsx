"use client"

import { useEffect, useRef, type ReactNode } from "react"

function syncSettled(root: HTMLElement) {
  const host = root.closest<HTMLElement>("[data-particle-host]")
  const reveal = host?.getAttribute("data-particle-reveal")
  const links = root.querySelectorAll<HTMLElement>("[data-settle-lift]")

  if (reveal == null || reveal === "full") {
    for (const link of links) {
      if (!link.hasAttribute("data-settled")) link.setAttribute("data-settled", "")
    }
    return
  }

  const hostTop = host?.getBoundingClientRect().top ?? 0
  const line = hostTop + Number(reveal)
  const states = Array.from(links, (link) => ({
    link,
    settled: link.getBoundingClientRect().bottom <= line + 0.5,
  }))

  for (const { link, settled } of states) {
    const hasAttr = link.hasAttribute("data-settled")
    if (settled && !hasAttr) link.setAttribute("data-settled", "")
    else if (!settled && hasAttr) link.removeAttribute("data-settled")
  }
}

export function ArticleCardList({
  className,
  children,
}: {
  className?: string
  children: ReactNode
}) {
  const ref = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    let frame = 0
    const schedule = () => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        syncSettled(root)
      })
    }

    schedule()
    const host = root.closest("[data-particle-host]")
    host?.addEventListener("particlescroll", schedule)
    window.addEventListener("resize", schedule)
    return () => {
      cancelAnimationFrame(frame)
      host?.removeEventListener("particlescroll", schedule)
      window.removeEventListener("resize", schedule)
    }
  }, [])

  return (
    <ul ref={ref} className={className}>
      {children}
    </ul>
  )
}
