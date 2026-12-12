/** 站点默认摘要（meta / OG / JSON-LD） */
const defaultSiteDescription =
    "Lang 的个人技术博客，记录云原生、前端、后端、数据库、中间件等领域的学习笔记与实践总结。"

/** 全站默认 OG / 分享图（CDN 绝对地址） */
const siteOgImageUrl = "https://cdn.cnlang.net/og-image.png"

export const siteConfig = {
    site: {
        title: {
            default: "Lang's Blog",
            template: "%s | Lang's Blog",
        },
        description: defaultSiteDescription,
        /** 展示名与个人页路径；完整 URL 由 `siteAuthorProfileUrl()` / `siteAuthors()` 按环境拼接 */
        author: {
            name: 'Lang',
            profilePath: '/about',
        },
        referrer: 'strict-origin-when-cross-origin',
        keywords: ['blog'],
        image: siteOgImageUrl,
        icons: {
            icon: '/favicon.ico',
            shortcut: '/favicon.ico',
            apple: '/apple-icon.png'
        }
    },
    social: {
        github: {
            url: 'https://github.com/iferrnil/',
            username: 'gnalli',
        },
        twitter: {
            url: 'https://x.com/0xlang_AI',
        },
    },
    /** 侧边栏打赏弹层（填入收款码图片路径后替换占位符） */
    donate: {
        message: '☕ 请我喝杯咖啡',
        /** 微信赞赏码，例如 `/images/donate-wechat.png` */
        wechatImage: '/wx.jpg',
        /** 支付宝收款码，例如 `/images/donate-alipay.png` */
        alipayImage: '/zfb.jpg',
    },
    /**
     * 首页「作品」。改这里即可，不必发新文章。
     * moreHref 自己指定：站内 `/products/slug` 会生成详情页，站外链接只跳转、不生成页面。
     * image.light / image.dark 各一张，随主题切换。
     */
    works: [
        {
            name: "AI News Radar",
            summary: "自托管实时 AI 资讯雷达",
            href: 'https://github.com/iferrnil/ai-news-radar',
            moreHref: 'https://github.com/iferrnil/ai-news-radar',
            image: {
                light: '/images/works/ai-rader-light.png',
                dark: '/images/works/ai-rader-dark.png',
                width: 2594,
                height: 2058,
            },
        },
        {
            name: "RexLens",
            summary: "面向 Rex 终端的 TUI 代码与变更审查工具",
            href: 'https://github.com/iferrnil/rexlens',
            moreHref: 'https://github.com/iferrnil/rexlens',
            image: {
                light: '/images/works/rexlens-light.png',
                dark: '/images/works/rexlens-dark.png',
                width: 928,
                height: 591,
            },
        },
    ],
    seo: {
        metadataBase: new URL('https://www.cnlang.net/'),
        alternates: {
            types: {
                'application/rss+xml': '/rss.xml',
                'application/atom+xml': '/atom.xml',
            },
        },
        openGraph: {
            title: "Lang's Blog",
            description: defaultSiteDescription,
            locale: 'zh_CN',
            url: '/',
            siteName: "Lang's Blog",
            images: [
                {
                    url: siteOgImageUrl,
                },
            ],
            type: 'website',
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                noimageindex: false,
                'max-video-preview': -1,
                'max-image-preview': 'large',
                'max-snippet': -1,
            },
        },
        verification: {
            google: 'mgIluz7N4SUy0mS_pJaQz8bRBoJhzpIIOw1ww4c6zEo'
        }
    }
}

/**
 * 当前站点根 URL（无尾斜杠）。
 * 开发环境在 `.env` 设置 `NEXT_PUBLIC_APP_URL=http://localhost:3000`；
 * 未设置时回退到生产 `seo.metadataBase`。
 */
export function sitePublicOrigin(): string {
    const raw = process.env.NEXT_PUBLIC_APP_URL?.trim()
    if (raw) {
        return raw.replace(/\/$/, "")
    }
    return new URL(siteConfig.seo.metadataBase).origin.replace(/\/$/, "")
}

/** 作者个人页绝对地址（与当前环境域名一致） */
export function siteAuthorProfileUrl(): string {
    const p = siteConfig.site.author.profilePath.trim()
    const path = p.startsWith("/") ? p : `/${p}`
    return `${sitePublicOrigin()}${path}`
}

/** 供 `metadata.authors`、JSON-LD 等 */
export function siteAuthors(): { name: string; url: string }[] {
    return [
        {
            name: siteConfig.site.author.name,
            url: siteAuthorProfileUrl(),
        },
    ]
}

/** 保留全站 RSS/Atom feed alternates 的同时设置页面级 canonical */
export function buildPageAlternates(canonical: string) {
    return {
        canonical,
        types: siteConfig.seo.alternates.types,
    }
}

/** SEO canonical 站点根（无尾斜杠），与 sitemap / 正文 canonical 一致 */
export function siteSeoOrigin(): string {
    return new URL(siteConfig.seo.metadataBase).origin.replace(/\/$/, "")
}
