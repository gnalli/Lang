import assert from "node:assert/strict"
import test from "node:test"
import { parseKeywords, tagCountsFromBlogs } from "../lib/blog-tags.ts"
import { extractToc, formatTocLabel, getVisibleTocIndices } from "../lib/extract-toc.ts"
import { formatDate, formatDateList, formatDotMonthDay } from "../lib/format-date.ts"
import { tokenizeSearchQuery, tokenizeSearchText } from "../lib/search-index.ts"

test("parseKeywords & tagCountsFromBlogs deduplicate case-insensitively per post", () => {
  assert.deepEqual(
    parseKeywords("Docker, docker；K8s、Go|eBPF，k8s"),
    ["Docker", "K8s", "Go", "eBPF"],
  )

  const counts = tagCountsFromBlogs([
    { keywords: "Docker, docker, Go" },
    { keywords: "docker, Cilium" },
  ])
  assert.deepEqual(counts, [
    { tag: "Cilium", count: 1 },
    { tag: "Docker", count: 2 },
    { tag: "Go", count: 1 },
  ])
})

test("extractToc preserves inline code, underscores, and ignores indented/fenced code", () => {
  const md = [
    "### 前导子标题",
    "## Using `Array<T>` and tcp_tw_reuse",
    "",
    "    # indented comment must be ignored",
    "",
    "正文提到 ```inline``` 不应吞掉后续标题。",
    "",
    "```bash",
    "# bash comment must be ignored",
    "```",
    "",
    "## 小结",
  ].join("\n")

  const items = extractToc(md)
  assert.equal(items.length, 3)
  assert.deepEqual(
    items.map((item) => item.text),
    ["前导子标题", "Using Array<T> and tcp_tw_reuse", "小结"],
  )
  assert.equal(items[1]?.id, "using-arrayt-and-tcp_tw_reuse")

  assert.equal(formatTocLabel("1. 第一节"), "第一节")
  assert.deepEqual(getVisibleTocIndices(items, 0, 2), [0, 1, 2])
})

test("format-date helpers handle plain dates, Asia/Shanghai offsets, and invalid inputs", () => {
  assert.equal(formatDate("2026-04-06"), "2026年4月6日")
  assert.equal(formatDate("2026-04-05T20:00:00Z"), "2026年4月6日")
  assert.equal(formatDotMonthDay("2026-04-06"), "04.06")
  assert.equal(formatDateList("2026-04-06"), "4/6/2026")
  assert.equal(formatDate("not-a-date"), "not-a-date")
})

test("search tokenizer splits Han bigrams without polluting multi-char queries", () => {
  assert.deepEqual(tokenizeSearchText("架构"), ["架构", "构"])
  assert.deepEqual(tokenizeSearchQuery("架构"), ["架构"])
  assert.deepEqual(tokenizeSearchQuery("网"), ["网"])
  assert.deepEqual(tokenizeSearchQuery("Next16 网关"), ["Next16", "网关"])
})
