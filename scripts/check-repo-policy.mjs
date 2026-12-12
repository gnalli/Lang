import { execFileSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"

const rootDir = process.cwd()
const failures = []

function read(relPath) {
  return fs.readFileSync(path.join(rootDir, relPath), "utf8")
}

function listTrackedFiles() {
  try {
    const out = execFileSync("git", ["ls-files"], { cwd: rootDir, encoding: "utf8" })
    return out.split(/\r?\n/).filter(Boolean)
  } catch {
    const results = []
    const walk = (dir) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        if (
          entry.name === "node_modules" ||
          entry.name === ".git" ||
          entry.name === ".next" ||
          entry.name === ".content-collections"
        ) {
          continue
        }
        const full = path.join(dir, entry.name)
        if (entry.isDirectory()) walk(full)
        else results.push(path.relative(rootDir, full).replace(/\\/g, "/"))
      }
    }
    walk(rootDir)
    return results
  }
}

// 1. npm-only lockfile policy
for (const lockfile of ["pnpm-lock.yaml", "yarn.lock", "bun.lock", "bun.lockb"]) {
  if (fs.existsSync(path.join(rootDir, lockfile))) {
    failures.push(`Disallowed non-npm lockfile present: ${lockfile}`)
  }
}

// 2. Block tracked plan / archive / editor-rule bloat
const disallowedPrefixes = [
  "plans/",
  "archives/",
  "archive/",
  "docs/plans/",
  "docs/archives/",
  ".cursor/",
]
for (const file of listTrackedFiles()) {
  if (disallowedPrefixes.some((prefix) => file.startsWith(prefix))) {
    failures.push(`Disallowed plan/archive/rule file tracked: ${file}`)
  }
}

// 3. app/globals.css ui-sdk layer + light/dark token parity
const globalsCss = read("app/globals.css")
const firstLine = globalsCss.split(/\r?\n/, 1)[0]?.trim()
if (firstLine !== '@import "@ui-sdk/core/layer.css";') {
  failures.push(
    `app/globals.css line 1 must be '@import "@ui-sdk/core/layer.css";' (got ${JSON.stringify(firstLine)})`,
  )
}

function extractCssVars(blockText) {
  const map = new Map()
  for (const match of blockText.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    map.set(match[1], match[2].trim())
  }
  return map
}

const rootMatch = /^:root\s*\{([\s\S]*?)^\}/m.exec(globalsCss)
const darkMatch = /^\.dark\s*\{([\s\S]*?)^\}/m.exec(globalsCss)
if (!rootMatch || !darkMatch) {
  failures.push("app/globals.css must define top-level :root { ... } and .dark { ... } blocks")
} else {
  const layoutOnlyTokens = new Set(["--radius", "--site-header-height"])
  const rootVars = extractCssVars(rootMatch[1])
  const darkVars = extractCssVars(darkMatch[1])

  for (const key of rootVars.keys()) {
    if (!layoutOnlyTokens.has(key) && !darkVars.has(key)) {
      failures.push(`app/globals.css defines ${key} in :root without a .dark override`)
    }
  }
  for (const key of darkVars.keys()) {
    if (!rootVars.has(key)) {
      failures.push(`app/globals.css defines ${key} in .dark without a :root default`)
    }
  }

  // 4. Giscus dual-theme background sync, key={pathname}, and CORS headers
  const lightBg = rootVars.get("--background")?.toLowerCase()
  const darkBg = darkVars.get("--background")?.toLowerCase()
  const giscusChecks = [
    ["public/giscus/site-light.css", lightBg],
    ["public/giscus/site-dark.css", darkBg],
  ]
  for (const [cssPath, expectedBg] of giscusChecks) {
    const css = read(cssPath).toLowerCase()
    if (!expectedBg) {
      failures.push(`Missing --background token for ${cssPath}`)
      continue
    }
    if (!css.includes(`background-color: ${expectedBg};`)) {
      failures.push(`${cssPath} html/body background-color does not match ${expectedBg}`)
    }
    if (!css.includes(`--color-canvas-default: ${expectedBg};`)) {
      failures.push(`${cssPath} --color-canvas-default does not match ${expectedBg}`)
    }
  }
}

const commentsTsx = read("components/comments.tsx")
if (!/<Giscus\b[\s\S]*?\bkey=\{pathname\}/m.test(commentsTsx)) {
  failures.push("components/comments.tsx must preserve <Giscus key={pathname} />")
}

const nextConfig = read("next.config.mjs")
if (!nextConfig.includes("/giscus/:path*") || !nextConfig.includes("Access-Control-Allow-Origin")) {
  failures.push("next.config.mjs must preserve /giscus/:path* Access-Control-Allow-Origin header")
}

// 5. Server-only secret isolation
function collectCodeFiles(dir) {
  const out = []
  const abs = path.join(rootDir, dir)
  if (!fs.existsSync(abs)) return out
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const next = path.join(dir, entry.name)
    if (entry.isDirectory()) out.push(...collectCodeFiles(next))
    else if (/\.(ts|tsx)$/.test(entry.name)) out.push(next.replace(/\\/g, "/"))
  }
  return out
}

for (const rel of [
  ...collectCodeFiles("app"),
  ...collectCodeFiles("components"),
  ...collectCodeFiles("lib"),
]) {
  const src = read(rel)
  if (!/\b(SUPABASE_SERVICE_ROLE_KEY|GITHUB_TOKEN)\b/.test(src)) continue
  if (/^\s*["']use client["']/.test(src)) {
    failures.push(`Client module references server secret: ${rel}`)
  } else if (rel.startsWith("lib/") && !/import\s+["']server-only["']/.test(src)) {
    failures.push(`lib module referencing server secret must import "server-only": ${rel}`)
  }
}

// 6. Lowercase Markdown code fences
const blogDir = path.join(rootDir, "content/blogs")
if (fs.existsSync(blogDir)) {
  for (const file of fs.readdirSync(blogDir)) {
    if (!file.endsWith(".md")) continue
    const lines = read(path.join("content/blogs", file)).split(/\r?\n/)
    let inFence = false
    for (let i = 0; i < lines.length; i++) {
      const m = /^ {0,3}(`{3,}|~{3,})([A-Za-z0-9_+-]*)/.exec(lines[i])
      if (!m) continue
      if (!inFence) {
        inFence = true
        const lang = m[2]
        if (lang && /[A-Z]/.test(lang)) {
          failures.push(`Uppercase code fence language "${lang}" in content/blogs/${file}:${i + 1}`)
        }
      } else if (!m[2]) {
        inFence = false
      }
    }
  }
}

if (failures.length > 0) {
  console.error("Repo policy violations found:\n" + failures.map((f) => `  - ${f}`).join("\n"))
  process.exit(1)
}

console.log("✓ Repo policy checks passed (6/6)")
