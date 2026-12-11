import type { AsPlainObject, Options } from "minisearch"

/** 命令面板 MiniSearch 文档结构 */
export type SearchIndexDoc = {
    id: string
    slug: string
    title: string
    summary: string
    keywords: string
    content: string
}

const TOKEN_SEGMENT_RE = /\p{Script=Han}+|[a-zA-Z0-9]+/gu

/**
 * 英文/数字按词切分；连续汉字切为 2-gram（并补尾字以配合 prefix 检索单字），
 * 使中文标题、摘要与正文中的任意词组均可被 MiniSearch 命中。
 */
export function tokenizeSearchText(text: string): string[] {
    const tokens: string[] = []
    for (const match of text.matchAll(TOKEN_SEGMENT_RE)) {
        const seg = match[0]
        if (!seg) continue
        if (/^\p{Script=Han}/u.test(seg)) {
            const chars = Array.from(seg)
            if (chars.length === 1) {
                tokens.push(chars[0]!)
            } else {
                for (let i = 0; i < chars.length - 1; i++) {
                    tokens.push(chars[i]! + chars[i + 1]!)
                }
                tokens.push(chars[chars.length - 1]!)
            }
        } else {
            tokens.push(seg)
        }
    }
    return tokens
}

/** MiniSearch 配置（服务端 export / 客户端 loadJSON 须完全一致） */
export const MINI_SEARCH_INDEX_OPTIONS: Options<SearchIndexDoc> = {
    idField: "id",
    fields: ["title", "summary", "keywords", "content"],
    storeFields: ["slug", "title", "summary"],
    tokenize: tokenizeSearchText,
    searchOptions: {
        prefix: true,
        fuzzy: 0.2,
    },
}

export type SearchIndexPayload = {
    index: AsPlainObject
}
