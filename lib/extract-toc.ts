import GithubSlugger from "github-slugger"

export type TocItem = {
    depth: number
    /** 原始标题文本，用于生成与正文一致的锚点 id */
    text: string
    id: string
}

function stripInlineMarkdown(raw: string): string {
    const codeSpans: string[] = []
    const protectedCode = raw.replace(/`+([^`]+)`+/g, (_match, inner: string) => {
        const token = `\u0000CODE${codeSpans.length}\u0000`
        codeSpans.push(inner)
        return token
    })

    const stripped = protectedCode
        .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
        .replace(/(\*\*|__)(.*?)\1/g, "$2")
        .replace(/\*([^*]+)\*/g, "$1")
        .replace(/(^|[^\p{L}\p{N}_])_([^_]+?)_(?=[^\p{L}\p{N}_]|$)/gu, "$1$2")
        .replace(/~~(.*?)~~/g, "$1")
        .replace(/<[^>]+>/g, "")
        .replace(/\\([\\`*_{}[\]()#+\-.!])/g, "$1")

    return stripped
        .replace(/\u0000CODE(\d+)\u0000/g, (_match, idx: string) => codeSpans[Number(idx)] ?? "")
        .trim()
}

/** 目录展示用：去掉主章节「1. xxx」前的序号，避免与列表序号混淆 */
export function formatTocLabel(text: string): string {
    return text.trim().replace(/^\d+\.\s*/, "")
}

/** 找到 index 所属的一级（最浅 depth）标题在 items 中的下标 */
export function getTocTopLevelIndex(
    items: TocItem[],
    index: number,
    minDepth: number,
): number {
    for (let i = Math.min(index, items.length - 1); i >= 0; i--) {
        if (items[i]!.depth === minDepth) return i
    }
    return 0
}

export function tocSectionHasChildren(
    items: TocItem[],
    topLevelIndex: number,
    minDepth: number,
): boolean {
    for (let i = topLevelIndex + 1; i < items.length; i++) {
        if (items[i]!.depth === minDepth) return false
        if (items[i]!.depth > minDepth) return true
    }
    return false
}

/** 随滚动展开当前一级标题下的子项；默认仅展示一级标题 */
export function getVisibleTocIndices(
    items: TocItem[],
    activeIndex: number,
    minDepth: number,
): number[] {
    if (items.length === 0) return []

    const firstTopLevel = items.findIndex((item) => item.depth === minDepth)
    const topLevelIndex = getTocTopLevelIndex(items, activeIndex, minDepth)
    const expandChildren =
        firstTopLevel !== -1 &&
        items[topLevelIndex]?.depth === minDepth &&
        tocSectionHasChildren(items, topLevelIndex, minDepth)

    const indices: number[] = []
    for (let i = 0; i < items.length; i++) {
        if (
            items[i]!.depth === minDepth ||
            firstTopLevel === -1 ||
            i < firstTopLevel ||
            i === activeIndex ||
            (expandChildren &&
                getTocTopLevelIndex(items, i, minDepth) === topLevelIndex)
        ) {
            indices.push(i)
        }
    }
    return indices
}

/** 与 rehype-slug / github-slugger 一致的 id，供大纲锚点跳转 */
export function extractToc(markdown: string): TocItem[] {
    const slugger = new GithubSlugger()
    const items: TocItem[] = []
    let fenceChar: "`" | "~" | null = null
    let fenceLen = 0

    for (const line of markdown.split(/\r?\n/)) {
        const fenceMatch = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line)
        if (fenceMatch) {
            const marker = fenceMatch[1]!
            const info = fenceMatch[2] ?? ""
            const char = marker[0] as "`" | "~"
            if (fenceChar === null) {
                if (char === "~" || !info.includes("`")) {
                    fenceChar = char
                    fenceLen = marker.length
                    continue
                }
            } else if (
                char === fenceChar &&
                marker.length >= fenceLen &&
                info.trim() === ""
            ) {
                fenceChar = null
                fenceLen = 0
                continue
            }
        }
        if (fenceChar !== null) continue

        const m = /^ {0,3}(#{1,6})\s+(.+?)(?:\s+#*)?$/.exec(line.trimEnd())
        if (!m) continue
        const depth = m[1]!.length
        const text = stripInlineMarkdown(m[2]!.trim())
        if (!text) continue
        items.push({ depth, text, id: slugger.slug(text) })
    }

    return items
}
