const SHANGHAI_PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Shanghai",
  year: "numeric",
  month: "numeric",
  day: "numeric",
})

function extractDateParts(date: string): { year: number; month: number; day: number } | null {
  const iso = date.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (iso) {
    const year = Number(iso[1])
    const month = Number(iso[2])
    const day = Number(iso[3])
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) {
      return { year, month, day }
    }
  }
  const d = new Date(date)
  if (Number.isNaN(d.getTime())) return null

  let year = 0
  let month = 0
  let day = 0
  for (const part of SHANGHAI_PARTS.formatToParts(d)) {
    if (part.type === "year") year = Number(part.value)
    else if (part.type === "month") month = Number(part.value)
    else if (part.type === "day") day = Number(part.value)
  }
  if (!year || !month || !day) return null
  return { year, month, day }
}

export function formatDate(date: string) {
  const parts = extractDateParts(date)
  if (!parts) return date
  return `${parts.year}年${parts.month}月${parts.day}日`
}

/** 归档卡片右上角：`04.12` */
export function formatDotMonthDay(date: string) {
  const parts = extractDateParts(date)
  if (!parts) return ""
  const m = String(parts.month).padStart(2, "0")
  const day = String(parts.day).padStart(2, "0")
  return `${m}.${day}`
}

/** 列表日期（如 `4/10/2026`），用于首页近期文章、运维教程等 */
export function formatDateList(date: string) {
  const parts = extractDateParts(date)
  if (!parts) return date
  return `${parts.month}/${parts.day}/${parts.year}`
}
