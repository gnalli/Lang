import { NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabase-auth"

/** 近 N 个自然日（UTC），含当天 */
const DAYS = 14

function utcDateKey(isoOrDate: string | Date): string | null {
  const d = typeof isoOrDate === "string" ? new Date(isoOrDate) : isoOrDate
  if (Number.isNaN(d.getTime())) return null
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
  const rows: { id: string; created_at: string; visitor_id: string | number }[] = []
  const endIso = end.toISOString()
  let cursorCreatedAt: string | null = null
  let cursorId: string | null = null

  for (let batch = 0; batch < MAX_BATCHES; batch++) {
    let query = supabase
      .from("page_views")
      .select("id, created_at, visitor_id")
      .gte("created_at", startUtc.toISOString())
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
      return NextResponse.json(
        { ok: false as const, reason: "db_error" as const, series: [] },
        { status: 500 },
      )
    }

    const chunk = (data ?? []) as { id: string; created_at: string; visitor_id: string | number }[]
    rows.push(...chunk)
    if (chunk.length < BATCH_SIZE) break
    const last = chunk[chunk.length - 1]!
    cursorCreatedAt = last.created_at
    cursorId = last.id
  }

  const byDay = new Map<string, { pv: number; visitors: Set<string> }>()
  for (let i = 0; i < DAYS; i++) {
    const d = new Date(startUtc)
    d.setUTCDate(startUtc.getUTCDate() + i)
    const key = utcDateKey(d)
    if (key) byDay.set(key, { pv: 0, visitors: new Set() })
  }

  for (const row of rows) {
    const key = utcDateKey(row.created_at)
    if (!key) continue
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
