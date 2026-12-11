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

function tokenizeHanSegments(text: string, includeTrailingSingle: boolean): string[] {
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
                if (includeTrailingSingle) {
                    tokens.push(chars[chars.length - 1]!)
                }
            }
        } else {
            tokens.push(seg)
        }
    }
    return tokens
}

/**
 * 构建索引分词：英文/数字按词切分；连续汉字切为 2-gram 并补尾字，配合单字前缀匹配。
 */
export function tokenizeSearchText(text: string): string[] {
    return tokenizeHanSegments(text, true)
}

/**
 * 查询分词：仅在单字查询时输出单字，多字词组仅切 2-gram，避免尾字污染匹配无关文章。
 */
export function tokenizeSearchQuery(text: string): string[] {
    return tokenizeHanSegments(text, false)
}

/** MiniSearch 配置（服务端 export / 客户端 loadJSON 须完全一致） */
export const MINI_SEARCH_INDEX_OPTIONS: Options<SearchIndexDoc> = {
    idField: "id",
    fields: ["title", "summary", "keywords", "content"],
    storeFields: ["slug", "title", "summary"],
    tokenize: tokenizeSearchText,
    searchOptions: {
        tokenize: tokenizeSearchQuery,
        prefix: true,
        fuzzy: 0.2,
    },
}

export type SearchIndexPayload = {
    index: AsPlainObject
}
