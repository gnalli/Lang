import "server-only"

import { unstable_cache } from "next/cache"
import { ANALYTICS_CACHE_REVALIDATE_SECONDS } from "@/lib/analytics-config"
import { getSupabaseAdmin } from "@/lib/supabase-auth"

async function fetchSlugPageViews(slug: string): Promise<number> {
  const supabase = getSupabaseAdmin()
  if (!supabase) throw new Error("Supabase admin client unavailable")

  const { data: totalsRow, error: totalsError } = await supabase
    .from("blog_slug_pv_totals")
    .select("pv")
    .eq("slug", slug)
    .maybeSingle()

  if (!totalsError && totalsRow) {
    return Number(totalsRow.pv)
  }
  if (totalsError) {
    console.error("[analytics] blog_slug_pv_totals:", totalsError.message)
  }

  const { data: viewRow, error: viewError } = await supabase
    .from("blog_page_view_stats")
    .select("pv")
    .eq("slug", slug)
    .maybeSingle()

  if (viewError) {
    console.error("[analytics] blog_page_view_stats:", viewError.message)
    throw viewError
  }

  return viewRow ? Number(viewRow.pv) : 0
}

const getCachedSlugPageViews = unstable_cache(
  (slug: string) => fetchSlugPageViews(slug),
  ["analytics-slug-pv"],
  { revalidate: ANALYTICS_CACHE_REVALIDATE_SECONDS },
)

/** 单篇博文 PV；Supabase 未配置或查询失败时返回 null（不缓存异常） */
export async function getBlogSlugPageViews(slug: string): Promise<number | null> {
  if (!slug || !getSupabaseAdmin()) return null
  try {
    return await getCachedSlugPageViews(slug)
  } catch {
    return null
  }
}
