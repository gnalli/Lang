"use client"

import * as React from "react"
import dynamic from "next/dynamic"
import { XIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer"
import { analyticsDrawerController } from "@/lib/analytics-drawer-controller"
import { cn } from "@/lib/utils"

const HeaderAnalyticsDrawerBody = dynamic(
  () =>
    import("@/components/header/header-analytics-drawer").then(
      (m) => m.HeaderAnalyticsDrawerBody,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex flex-1 items-center justify-center text-xs text-muted-foreground">
        加载中…
      </div>
    ),
  },
)

export function AnalyticsDrawerOutlet({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [hasOpened, setHasOpened] = React.useState(false)

  return (
    <>
      {children}
      <Drawer
        controller={analyticsDrawerController}
        swipeDirection="down"
        showSwipeHandle
        onOpenChange={(nextOpen) => {
          setOpen(nextOpen)
          if (nextOpen) {
            setHasOpened(true)
          }
        }}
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
          <DrawerHeader className="relative shrink-0 px-10 pt-1 text-center md:text-center">
            <DrawerTitle className="text-sm font-semibold tracking-tight text-foreground">
              全站访问趋势
            </DrawerTitle>
            <DrawerDescription className="text-xs text-muted-foreground">
              近 14 日全站 PV / UV 访问趋势
            </DrawerDescription>
            <DrawerClose
              render={
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="absolute top-1 right-3 text-muted-foreground hover:text-foreground"
                  aria-label="关闭全站访问趋势"
                />
              }
            >
              <XIcon aria-hidden />
            </DrawerClose>
          </DrawerHeader>
          {hasOpened ? <HeaderAnalyticsDrawerBody open={open} /> : null}
        </DrawerContent>
      </Drawer>
    </>
  )
}
