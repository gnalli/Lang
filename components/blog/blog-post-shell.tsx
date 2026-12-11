import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

type BlogPostShellProps = {
    children: ReactNode
    toc?: ReactNode
    className?: string
}

export function BlogPostShell({ children, toc, className }: BlogPostShellProps) {
    if (!toc) {
        return (
            <article className={cn("w-full min-w-0 max-w-216", className)}> 
                {children}
            </article>
        )
    }

    return (
        <div
            className={cn(
                "grid w-full grid-cols-1 gap-y-10",
                "lg:grid-cols-[minmax(0,54rem)_12.5rem]",
                "lg:items-stretch lg:justify-start lg:gap-x-10",
                className,
            )}
        >
            <article className="min-w-0">{children}</article>
            <div className="pointer-events-none hidden min-h-0 min-w-0 lg:block">
                {toc}
            </div>
        </div>
    )
}
