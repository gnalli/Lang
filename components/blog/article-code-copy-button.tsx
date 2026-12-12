"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { copyTextToClipboard } from "@/components/blog/clipboard"
import { Button } from "@/components/ui/button"
import { toast } from "@/components/ui/toast"

type Props = {
    /** 服务端从 `<pre>` 提取的纯文本，优先用于复制 */
    codeText: string
    /** 与外层 `<figure id>` 一致，复制失败时回退读取 DOM */
    figureId: string
}

export function ArticleCodeCopyButton({ codeText, figureId }: Props) {
    const [copied, setCopied] = React.useState(false)
    const timerRef = React.useRef<number | null>(null)

    React.useEffect(() => {
        return () => {
            if (timerRef.current !== null) {
                window.clearTimeout(timerRef.current)
            }
        }
    }, [])

    async function copy() {
        let text = codeText.trim().length > 0 ? codeText.replace(/\n+$/, "") : ""
        if (!text && typeof document !== "undefined") {
            const pre = document.getElementById(figureId)?.querySelector("pre")
            text = (pre?.innerText ?? "").replace(/\n+$/, "")
        }
        if (!text.trim()) return
        const ok = await copyTextToClipboard(text)
        if (!ok) {
            toast.error("复制失败，请手动复制")
            return
        }
        toast.success("代码已复制到剪贴板")
        if (timerRef.current !== null) {
            window.clearTimeout(timerRef.current)
        }
        setCopied(true)
        timerRef.current = window.setTimeout(() => {
            timerRef.current = null
            setCopied(false)
        }, 2000)
    }

    return (
        <Button
            type="button"
            size="icon-xs"
            variant="ghost"
            className="shrink-0 text-muted-foreground hover:text-foreground"
            aria-label={copied ? "已复制" : "复制代码"}
            onClick={() => void copy()}
        >
            {copied ? (
                <CheckIcon className="size-3.5" aria-hidden />
            ) : (
                <CopyIcon className="size-3.5" aria-hidden />
            )}
        </Button>
    )
}
