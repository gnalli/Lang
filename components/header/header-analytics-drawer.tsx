"use client"

import * as React from "react"
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { analyticsDrawerController } from "@/lib/analytics-drawer-controller"
import { cn } from "@/lib/utils"

type TrendPoint = {
  date: string
  label: string
  pv: number
  uv: number
}

type TrendsPayload =
  | { ok: true; series: TrendPoint[] }
  | { ok: false; reason: string; series: TrendPoint[] }

const chartConfig = {
  pv: {
    label: "PV",
    color: "var(--foreground)",
  },
  uv: {
    label: "UV",
    color: "var(--muted-foreground)",
  },
} satisfies ChartConfig

function ChartLegend() {
  return (
    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-foreground" aria-hidden />
        PV
      </span>
      <span className="inline-flex items-center gap-1.5">
        <span className="size-1.5 rounded-full bg-muted-foreground" aria-hidden />
        UV
      </span>
    </div>
  )
}

function ChartPanel({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className={cn("min-h-0 min-w-0 flex-1 overflow-hidden rounded-2xl bg-muted", className)}>
      {children}
    </div>
  )
}

function ChartStatus({ children }: { children: React.ReactNode }) {
  return (
    <ChartPanel>
      <div className="flex h-full min-h-36 items-center justify-center px-4 text-center text-xs leading-relaxed text-muted-foreground">
        {children}
      </div>
    </ChartPanel>
  )
}

export function HeaderAnalyticsDrawer({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const [payload, setPayload] = React.useState<TrendsPayload | null>(null)
  const [loading, setLoading] = React.useState(false)

  React.useEffect(() => {
    if (!open) return
    let cancelled = false
    void Promise.resolve()
      .then(() => {
        if (!cancelled) setLoading(true)
        return fetch("/api/analytics/site-trends", { credentials: "same-origin" })
      })
      .then(async (res) => {
        const body = (await res.json()) as Partial<TrendsPayload> | null
        if (
          body &&
          typeof body.ok === "boolean" &&
          Array.isArray(body.series)
        ) {
          return body as TrendsPayload
        }
        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`)
        }
        throw new Error("Invalid trends payload")
      })
      .then((body) => {
        if (!cancelled) setPayload(body)
      })
      .catch(() => {
        if (!cancelled) setPayload({ ok: false, reason: "network", series: [] })
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [open])

  const series = payload?.series ?? []
  const showConfigureHint = payload?.ok === false && payload.reason === "not_configured"
  const showGenericError = payload?.ok === false && payload.reason !== "not_configured"

  return (
    <Drawer
      controller={analyticsDrawerController}
      open={open}
      onOpenChange={onOpenChange}
      container={typeof document !== "undefined" ? document.body : undefined}
      swipeDirection="down"
      showSwipeHandle
    >
      <DrawerContent
        overlayClassName="bg-foreground/15 backdrop-blur-none"
        className={cn(
          "mx-auto h-[min(32rem,calc(100dvh-var(--site-header-height)))] w-[calc(100%-1.5rem)] max-w-none",
          "rounded-t-3xl rounded-b-none border border-b-0 border-border bg-popover shadow-lg",
          "[--drawer-inset:0px] [--drawer-content-max-height:calc(100dvh-var(--site-header-height))]",
          "pb-[env(safe-area-inset-bottom,0px)]",
        )}
      >
        <DrawerHeader className="shrink-0 px-4 pt-1 text-center md:text-center">
          <DrawerTitle className="text-sm font-semibold tracking-tight text-foreground">
            全站访问趋势
          </DrawerTitle>
          <DrawerDescription className="text-xs text-muted-foreground">
            近 14 日全站 PV / UV 访问趋势
          </DrawerDescription>
        </DrawerHeader>

        <div className="shrink-0 px-4 pt-3">
          <ChartLegend />
        </div>

        <div className="flex min-h-0 flex-1 flex-col px-3 pt-3 pb-4">
          {loading ? (
            <ChartStatus>加载中…</ChartStatus>
          ) : showConfigureHint ? (
            <ChartStatus>Supabase 连接失败，请检查相关配置…</ChartStatus>
          ) : showGenericError ? (
            <ChartStatus>趋势数据暂时无法加载，请稍后重试。</ChartStatus>
          ) : (
            <ChartPanel className="px-1 py-2">
              <ChartContainer
                config={chartConfig}
                initialDimension={{ width: 320, height: 220 }}
                className="aspect-auto h-full min-h-36 w-full"
              >
                <LineChart
                  data={series}
                  margin={{ left: 0, right: 8, top: 8, bottom: 0 }}
                  accessibilityLayer
                >
                  <CartesianGrid
                    vertical={false}
                    stroke="var(--border)"
                    strokeOpacity={0.55}
                  />
                  <XAxis
                    dataKey="label"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                    interval="preserveStartEnd"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    width={32}
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                  />
                  <ChartTooltip
                    cursor={{ stroke: "var(--border)", strokeWidth: 1 }}
                    content={<ChartTooltipContent indicator="line" />}
                  />
                  <Line
                    type="monotone"
                    dataKey="pv"
                    stroke="var(--color-pv)"
                    strokeWidth={2}
                    dot={false}
                    activeDot={{ r: 3, strokeWidth: 0 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="uv"
                    stroke="var(--color-uv)"
                    strokeWidth={2}
                    strokeOpacity={0.85}
                    dot={false}
                    activeDot={{ r: 3, strokeWidth: 0 }}
                  />
                </LineChart>
              </ChartContainer>
            </ChartPanel>
          )}
        </div>
      </DrawerContent>
    </Drawer>
  )
}
