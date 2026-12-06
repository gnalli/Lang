import { NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase-auth"

/** 近 N 个自然日（UTC），含当天 */
const DAYS = 14

function utcDateKey(isoOrDate: string | Date): string {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate
  return d.toISOString().slice(0, 10)
}

export async function GET() {
  const supabase = getSupabaseAdmin()
  if (!supabase) {
    return NextResponse.json(
      { ok: false as const, reason: "not_configured" as const, series: [] },
      { status: 503 },
    )
  }

  const end = new Date()
  const startUtc = new Date(
    Date.UTC(end.getUTCFullYear(), end.getUTCMonth(), end.getUTCDate()),
  )
  startUtc.setUTCDate(startUtc.getUTCDate() - (DAYS - 1))

  const BATCH_SIZE = 1000
  const MAX_BATCHES = 50
  const rows: { created_at: string; visitor_id: string | number }[] = []

  for (let batch = 0; batch < MAX_BATCHES; batch++) {
    const from = batch * BATCH_SIZE
    const to = from + BATCH_SIZE - 1
    const { data, error } = await supabase
      .from("page_views")
      .select("created_at, visitor_id")
      .gte("created_at", startUtc.toISOString())
      .order("id", { ascending: true })
      .range(from, to)

    if (error) {
      console.error("[analytics/site-trends]", error.message)
      return NextResponse.json(
        { ok: false as const, reason: "db_error" as const, series: [] },
        { status: 500 },
      )
    }

    const chunk = (data ?? []) as { created_at: string; visitor_id: string | number }[]
    rows.push(...chunk)
    if (chunk.length < BATCH_SIZE) break
  }

  const byDay = new Map<string, { pv: number; visitors: Set<string> }>()
  for (let i = 0; i < DAYS; i++) {
    const d = new Date(startUtc)
    d.setUTCDate(startUtc.getUTCDate() + i)
    const key = utcDateKey(d)
    byDay.set(key, { pv: 0, visitors: new Set() })
  }

  for (const row of rows) {
    const key = utcDateKey(row.created_at)
    const bucket = byDay.get(key)
    if (!bucket) continue
    bucket.pv += 1
    bucket.visitors.add(String(row.visitor_id))
  }

  const series = [...byDay.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, v]) => ({
      date,
      /** 轴标签：月-日 */
      label: `${date.slice(5, 7)}-${date.slice(8, 10)}`,
      pv: v.pv,
      uv: v.visitors.size,
    }))

  return NextResponse.json(
    { ok: true as const, series },
    {
      headers: {
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=300",
      },
    },
  )
}
