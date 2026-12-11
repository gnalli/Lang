"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { SITE_HEADER_OFFSET } from "@/lib/site-header-offset"
import { cn } from "@/lib/utils"

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main
      className={cn(
        "mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 text-center sm:px-6",
        SITE_HEADER_OFFSET.notFoundMainHeight,
      )}
    >
      <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-3xl">
        页面加载出现异常
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        抱歉，渲染当前页面时发生错误。你可以尝试重新加载，或返回首页继续浏览。
      </p>
      <div className="mt-6 flex w-full max-w-xs flex-col gap-2.5 sm:max-w-none sm:flex-row sm:justify-center sm:gap-4">
        <Button
          type="button"
          size="default"
          onClick={reset}
          className="min-h-11 w-full touch-manipulation sm:min-h-9 sm:w-auto"
        >
          重试
        </Button>
        <Button
          render={<Link href="/" />}
          variant="outline"
          size="default"
          className="min-h-11 w-full touch-manipulation sm:min-h-9 sm:w-auto"
        >
          返回首页
        </Button>
      </div>
    </main>
  )
}
