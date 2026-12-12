import { unstable_cache } from "next/cache"
import { NextResponse } from "next/server"
import { ANALYTICS_CACHE_REVALIDATE_SECONDS } from "@/lib/analytics-config"
import { getSupabaseAdmin } from "@/lib/supabase-auth"

/** 近 N 个自然日（UTC），含当天 */
const DAYS = 14
const BATCH_SIZE = 1000
const MAX_BATCHES = 50

type PageViewTrendRow = {
  id: string | number
  created_at: string
  visitor_id: string | number | null
}

type TrendPoint = {
  date: string
  label: string
  pv: number
  uv: number
}

function utcDateKey(isoOrDate: string | Date): string | null {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate
  if (Number.isNaN(d.getTime())) return null
  return d.toISOString().slice(0, 10)
}

async function fetchSiteTrendsSeries(): Promise<TrendPoint[]> {
  const supabase = getSupabaseAdmin()
  if (!supabase) throw new Error("Supabase admin client unavailable")

  const end = new Date()
  const startUtc = new Date(
    Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()),
  )
  startUtc.setUTCDate(startUtc.getUTCDate() - (DAYS - 1))

  const byDay = new Map<string, { pv: number; visitors: Set<string> }>()
  for (let i = 0; i < DAYS; i++) {
    const d = new Date(startUtc)
    d.setUTCDate(startUtc.getUTCDate() + i)
    const key = utcDateKey(d)
    if (key) byDay.set(key, { pv: 0, visitors: new Set() })
  }

  const startIso = startUtc.toISOString()
  const endIso = end.toISOString()
  let cursorCreatedAt: string | null = null
  let cursorId: string | number | null = null

  for (let batch = 0; batch < MAX_BATCHES; batch++) {
    let query = supabase
      .from("page_views")
      .select("id, created_at, visitor_id")
      .gte("created_at", startIso)
      .lte("created_at", endIso)
      .order("created_at", { ascending: true })
      .order("id", { ascending: true })
      .limit(BATCH_SIZE)

    if (cursorCreatedAt !== null && cursorId !== null) {
      const ts = JSON.stringify(cursorCreatedAt)
      const id = JSON.stringify(String(cursorId))
      query = query.or(
        `created_at.gt.${ts},and(created_at.eq.${ts},id.gt.${id})`,
      )
    }

    const { data, error } = await query
    if (error) {
      console.error("[analytics/site-trends]", error.message)
      throw error
    }

    const chunk = (data ?? []) as PageViewTrendRow[]
    for (const row of chunk) {
      const key = utcDateKey(row.created_at)
      if (!key) continue
      const bucket = byDay.get(key)
      if (!bucket) continue
      bucket.pv += 1
      if (row.visitor_id != null) {
        bucket.visitors.add(String(row.visitor_id))
      }
    }

    if (chunk.length < BATCH_SIZE) break
    const last = chunk[chunk.length - 1]!
    cursorCreatedAt = last.created_at
    cursorId = last.id
  }

  return [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => ({
      date,
      /** 轴标签：月-日 */
      label: `${date.slice(5, 7)}-${date.slice(8, 10)}`,
      pv: v.pv,
      uv: v.visitors.size,
    }))
}

const getCachedSiteTrendsSeries = unstable_cache(
  fetchSiteTrendsSeries,
  ["analytics-site-trends"],
  { revalidate: ANALYTICS_CACHE_REVALIDATE_SECONDS },
)

export async function GET() {
  if (!getSupabaseAdmin()) {
    return NextResponse.json(
      { ok: false as const, reason: "not_configured" as const, series: [] },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    )
  }

  try {
    const series = await getCachedSiteTrendsSeries()
    return NextResponse.json(
      { ok: true as const, series },
      {
        headers: {
          "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
        },
      },
    )
  } catch {
    return NextResponse.json(
      { ok: false as const, reason: "db_error" as const, series: [] },
      { status: 500, headers: { "Cache-Control": "no-store" } },
    )
  }
}
