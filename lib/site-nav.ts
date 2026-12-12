export const SITE_NAV_ITEMS = [
  { href: "/#articles", label: "文章" },
  { href: "/#works", label: "作品" },
  { href: "/archive", label: "归档" },
] as const

export const SITE_FOOTER_LINKS = [
  { href: "/archive", label: "归档", native: false },
  { href: "/about", label: "关于", native: false },
  { href: "/rss.xml", label: "RSS", native: true },
  { href: "/atom.xml", label: "Atom", native: true },
  { href: "/sitemap.xml", label: "站点地图", native: true },
] as const
