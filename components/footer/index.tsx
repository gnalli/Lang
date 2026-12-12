import Link from "next/link"
import { FooterPhysicsLoader } from "@/components/footer/footer-physics-loader"
import { siteConfig } from "@/lib/config"
import { SITE_FOOTER_LINKS } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const footerLinkClass =
  "inline-flex items-center max-sm:min-h-10 text-sm text-footer-foreground/75 transition-colors hover:text-footer-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-footer-foreground"

export default function Footer({ variant = "home" }: { variant?: "home" | "page" }) {
  const { github, twitter } = siteConfig.social
  const year = new Date().getFullYear()

  return (
    <footer
      data-footer={variant}
      className={cn(
        "relative overflow-clip text-footer-foreground",
        variant === "home" ? "bg-footer" : "mt-16 bg-footer sm:mt-20",
      )}
    >
      <div className="w-full pb-[env(safe-area-inset-bottom,0px)]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className={cn(
              "pt-10 pb-6 sm:pt-12 sm:pb-7",
              variant === "page" && "border-t border-border",
            )}
          >
            <div className="relative z-10 flex flex-col items-center gap-3 text-center md:flex-row md:items-center md:justify-between md:text-left">
              <nav
                aria-label="页脚导航"
                className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 md:justify-start"
              >
                {SITE_FOOTER_LINKS.map((item) =>
                  item.native ? (
                    <a key={item.href} href={item.href} className={footerLinkClass}>
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href}
                      prefetch={false}
                      className={footerLinkClass}
                    >
                      {item.label}
                    </Link>
                  ),
                )}
              </nav>

              <p className="text-sm text-footer-foreground/65">
                © {year} {siteConfig.site.title.default}
              </p>
            </div>

            <FooterPhysicsLoader githubUrl={github.url} twitterUrl={twitter.url} />
          </div>
        </div>
      </div>
    </footer>
  )
}
