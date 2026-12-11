import type { ReactNode } from "react"
import Link from "next/link"
import { GitHubIcon, XIcon } from "@/components/icons/social-icons"
import { siteConfig } from "@/lib/config"
import {
  SITE_FOOTER_CONTACT,
  SITE_FOOTER_LEGAL,
  SITE_FOOTER_SITEMAP,
} from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const socialLinkClass =
  "inline-flex items-center justify-center max-sm:size-9 text-footer-foreground/90 transition-colors hover:text-footer-foreground"

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={socialLinkClass}
      aria-label={label}
    >
      {children}
    </a>
  )
}

const footerLink = cn(
  "inline-flex items-center max-sm:min-h-8 text-sm text-footer-foreground/90 transition-colors hover:text-footer-foreground",
)

const footerHeading = "text-[0.6875rem] font-medium tracking-[0.16em] text-footer-foreground/55 uppercase"

export default function Footer({ variant = "home" }: { variant?: "home" | "page" }) {
  const { github, twitter } = siteConfig.social

  return (
    <footer
      data-footer={variant}
      className={cn(
        "text-footer-foreground",
        variant === "home" ? "bg-footer" : "mt-16 bg-footer sm:mt-20",
      )}
    >
      <div className="w-full pb-[env(safe-area-inset-bottom,0px)]">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-12 lg:py-14">
          <div className="grid gap-5 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16">
            <div className="space-y-3 sm:space-y-6">
              <p className="text-2xl font-semibold tracking-tight text-footer-foreground sm:text-4xl md:text-5xl">
                {siteConfig.site.title.default}
              </p>
              <p className="max-w-md text-sm leading-relaxed text-footer-foreground/75 sm:text-base">
                专注AI应用与运维实践，分享AI工具、教程。
              </p>

              <div className="flex items-center gap-2 max-sm:-ml-2 sm:gap-4">
                <SocialLink href={github.url} label="GitHub">
                  <GitHubIcon className="size-5" />
                </SocialLink>
                <SocialLink href={twitter.url} label="X">
                  <XIcon className="size-4" />
                </SocialLink>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-x-3 gap-y-5 sm:gap-6 lg:max-w-lg lg:justify-self-end xl:max-w-xl">
              <div>
                <p className={footerHeading}>导航</p>
                <ul className="mt-1.5 space-y-0.5 sm:mt-4 sm:space-y-2.5">
                  {SITE_FOOTER_SITEMAP.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} prefetch={false} className={footerLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[0.6875rem] font-medium tracking-[0.16em] text-footer-foreground/55">
                  Feeds
                </p>
                <ul className="mt-1.5 space-y-0.5 sm:mt-4 sm:space-y-2.5">
                  {SITE_FOOTER_LEGAL.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} prefetch={false} className={footerLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className={footerHeading}>联系</p>
                <ul className="mt-1.5 space-y-0.5 sm:mt-4 sm:space-y-2.5">
                  {SITE_FOOTER_CONTACT.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} prefetch={false} className={footerLink}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
