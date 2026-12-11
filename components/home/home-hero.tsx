"use client"

import dynamic from "next/dynamic"
import { motion, useReducedMotion } from "motion/react"
import { GitHubIcon, XIcon } from "@/components/icons/social-icons"
import { siteConfig } from "@/lib/config"
import { SITE_HEADER_OFFSET } from "@/lib/site-header-offset"
import { cn } from "@/lib/utils"

const HeroParticles = dynamic(
  () => import("./hero-particles").then((m) => m.HeroParticles),
  { ssr: false },
)

const iconClass = "inline-flex items-center justify-center max-sm:size-11 text-foreground/60 transition-colors hover:text-foreground"

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

function HeroText({ reduceMotion }: { reduceMotion: boolean }) {
  const github = siteConfig.social.github
  const twitter = siteConfig.social.twitter
  const item = (delay: number) => ({
    variants: fadeUp,
    initial: "hidden",
    animate: "show",
    transition: {
      duration: reduceMotion ? 0 : 0.8,
      delay: reduceMotion ? 0 : delay,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  })

  return (
    <div
      data-hero-text=""
      className="relative z-10 max-w-md lg:ml-12 motion-reduce:[&>*]:transform-none! motion-reduce:[&>*]:opacity-100!"
    >
      <motion.h1
        {...item(0.2)}
        className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl"
      >
        Hi, I’m Lang <span className="inline-block align-[0.04em] text-[0.75em]">👋</span>
      </motion.h1>
      <motion.div
        {...item(0.35)}
        className="mt-4 space-y-0.5 text-base leading-relaxed text-foreground/70 sm:mt-5 sm:text-lg"
      >
        <p>Former DevOps Engineer.</p>
        <p>Now an unemployed OPC making AI slop.</p>
      </motion.div>
      <motion.div {...item(0.5)} className="mt-6 flex items-center gap-1 sm:gap-5">
        <a
          href={github.url}
          target="_blank"
          rel="noopener noreferrer"
          className={iconClass}
          aria-label="GitHub"
        >
          <GitHubIcon className="size-5" />
        </a>
        <a
          href={twitter.url}
          target="_blank"
          rel="noopener noreferrer"
          className={iconClass}
          aria-label="X"
        >
          <XIcon className="size-4" />
        </a>
      </motion.div>
    </div>
  )
}

export function HomeHero() {
  const reduceMotion = useReducedMotion() ?? false

  return (
    <section
      data-home-hero
      className={cn(
        "relative -mx-4 overflow-hidden bg-background text-foreground sm:-mx-6",
        SITE_HEADER_OFFSET.margin,
        SITE_HEADER_OFFSET.heroHeight,
      )}
      aria-label="介绍"
    >
      <div className="absolute inset-0 mask-[linear-gradient(to_bottom,black_78%,transparent)]">
        <HeroParticles reduceMotion={reduceMotion} />
      </div>
      <div
        data-hero-content=""
        className={cn(
          "pointer-events-none relative mx-auto flex h-full w-full max-w-6xl items-end px-4 pb-16 sm:items-center sm:px-6 sm:pb-10 [&_a]:pointer-events-auto",
          SITE_HEADER_OFFSET.padding,
        )}
      >
        <HeroText reduceMotion={reduceMotion} />
      </div>
    </section>
  )
}
