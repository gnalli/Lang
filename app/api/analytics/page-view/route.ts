import { randomUUID } from "node:crypto"
import { allBlogs } from "content-collections"
import { NextResponse, type NextRequest } from "next/server"
import { z } from "zod"
import { PAGE_VIEW_DEBOUNCE_MINUTES } from "@/lib/analytics-config"
import { siteConfig, sitePublicOrigin, siteSeoOrigin } from "@/lib/config"
import { getSupabaseAdmin } from "@/lib/supabase-auth"

const COOKIE = "blog_vid"
const COOKIE_MAX_AGE = 60 * 60 * 24 * 400
const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i

const VALID_BLOG_SLUGS = new Set(allBlogs.map((blog) => blog.slug))
const ALLOWED_STATIC_PATHS = new Set<string>([
  "/",
  "/ops",
  "/ai",
  "/notes",
  "/archive",
  "/about",
  ...siteConfig.works
    .map((work) => work.moreHref.replace(/\/+$/, ""))
    .filter((href) => href.startsWith("/products/")),
])

const bodySchema = z.object({
  path: z.string().min(1).max(2048).regex(/^\//u),
  slug: z.union([z.string().min(1).max(512), z.null()]).optional(),
})

export async function POST(request: NextRequest) {
  const contentType = request.headers.get("content-type")?.toLowerCase() ?? ""
  if (!contentType.includes("application/json")) {
    return NextResponse.json({ ok: false, reason: "unsupported_media_type" }, { status: 415 })
  }

  const secFetchSite = request.headers.get("sec-fetch-site")
  if (
    secFetchSite &&
    secFetchSite !== "same-origin" &&
    secFetchSite !== "same-site" &&
    secFetchSite !== "none"
  ) {
    return NextResponse.json({ ok: false, reason: "cross_site_forbidden" }, { status: 403 })
  }

  const origin = request.headers.get("origin")
  if (origin) {
    const allowedOrigins = new Set([
      request.nextUrl.origin,
      sitePublicOrigin(),
      siteSeoOrigin(),
    ])
    if (!allowedOrigins.has(origin)) {
      return NextResponse.json({ ok: false, reason: "invalid_origin" }, { status: 403 })
    }
  }

  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json({ ok: false, reason: "not_configured" }, { status: 503 })
  }

  let json: unknown
  try {
    json = await request.json()
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid_json" }, { status: 400 })
  }

  const parsed = bodySchema.safeParse(json)
  if (!parsed.success) {
    return NextResponse.json({ ok: false, reason: "validation_error" }, { status: 400 })
  }

  const { path, slug: rawSlug } = parsed.data
  const slug = rawSlug === undefined ? null : rawSlug

  if (slug !== null) {
    if (!VALID_BLOG_SLUGS.has(slug) || path !== `/blog/${slug}`) {
      return NextResponse.json({ ok: false, reason: "invalid_blog_target" }, { status: 400 })
    }
  } else if (!ALLOWED_STATIC_PATHS.has(path)) {
    return NextResponse.json({ ok: false, reason: "invalid_path" }, { status: 400 })
  }

  const rawVisitorId = request.cookies.get(COOKIE)?.value
  const hasValidVisitorId =
    typeof rawVisitorId === "string" && UUID_RE.test(rawVisitorId)
  const visitorId = hasValidVisitorId ? rawVisitorId : randomUUID()
  const isNewVisitor = !hasValidVisitorId

  const debounceSince = new Date(
    Date.now() - PAGE_VIEW_DEBOUNCE_MINUTES * 60 * 1000,
  ).toISOString()

  let debounceQuery = supabase
    .from("page_views")
    .select("id")
    .eq("visitor_id", visitorId)
    .gte("created_at", debounceSince)
    .limit(1)

  debounceQuery = slug
    ? debounceQuery.eq("slug", slug)
    : debounceQuery.is("slug", null).eq("path", path)

  const { data: recentHit, error: debounceError } = await debounceQuery
  if (debounceError) {
    console.error("[analytics] debounce query:", debounceError.message)
    return NextResponse.json({ ok: false, reason: "db_error" }, { status: 500 })
  }

  if (recentHit?.length) {
    const res = NextResponse.json({ ok: true, deduped: true })
    if (isNewVisitor) {
      res.cookies.set(COOKIE, visitorId, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: COOKIE_MAX_AGE,
      })
    }
    return res
  }

  const { error } = await supabase.from("page_views").insert({
    path,
    slug,
    visitor_id: visitorId,
  })

  if (error) {
    console.error("[analytics] insert page_views:", error.message)
    return NextResponse.json({ ok: false, reason: "db_error" }, { status: 500 })
  }

  const res = NextResponse.json({ ok: true })
  if (isNewVisitor) {
    res.cookies.set(COOKIE, visitorId, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    })
  }
  return res
}
