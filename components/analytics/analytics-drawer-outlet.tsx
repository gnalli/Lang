"use client"

import type * as React from "react"
import { DrawerOutlet } from "@ui-sdk/react/drawer"
import { useReducedMotion } from "motion/react"
import { analyticsDrawerController } from "@/lib/analytics-drawer-controller"

export function AnalyticsDrawerOutlet({ children }: { children: React.ReactNode }) {
  const reduceMotion = useReducedMotion()

  return (
    <DrawerOutlet
      controller={analyticsDrawerController}
      keyframes={
        reduceMotion
          ? undefined
          : { scale: [1, 0.96], borderRadius: ["0px", "20px"] }
      }
      className="flex min-h-dvh origin-top flex-col bg-background data-open:overflow-hidden data-open:shadow-2xl data-open:ring-1 data-open:ring-border/60"
    >
      {children}
    </DrawerOutlet>
  )
}
