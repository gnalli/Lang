"use client"

import * as React from "react"
import Image from "next/image"
import { useReducedMotion } from "motion/react"
import {
  BunDumplingMascot,
  ChatGptIcon,
  ClaudeClawdMascot,
  CloudflareIcon,
  CursorIcon,
  DeepSeekWhaleMascot,
  DenoDinoMascot,
  FigmaIcon,
  GeminiIcon,
  GitBranchIcon,
  HuggingFaceMascot,
  KimiIcon,
  MiniMaxConchMascot,
  NextJsIcon,
  NodeJsIcon,
  OllamaLlamaMascot,
  PostgresSlonikMascot,
  PythonMascot,
  QwenMascot,
  ReactIcon,
  RedisIcon,
  RexieMascot,
  RustFerrisMascot,
  SupabaseIcon,
  TailwindIcon,
  TypeScriptIcon,
  VercelIcon,
  ZhipuGlmIcon,
} from "@/components/footer/footer-toy-icons"
import { GitHubIcon, XIcon } from "@/components/icons/social-icons"
import { cn } from "@/lib/utils"

type ImageToyKey =
  | "computer"
  | "golang"
  | "k8s"
  | "docker"
  | "terminal"
  | "linux"
  | "keycap"
  | "ai"

type MascotToyKey =
  | "claude"
  | "deepseek"
  | "rust"
  | "huggingface"
  | "postgres"
  | "python"
  | "ollama"
  | "bun"
  | "deno"
  | "rex"
  | "qwen"
  | "minimax"

type ClayTileKey =
  | "chatgpt"
  | "gemini"
  | "vercel"
  | "nextjs"
  | "git"
  | "kimi"
  | "zhipu"
  | "typescript"
  | "react"
  | "tailwind"
  | "redis"
  | "supabase"
  | "cloudflare"
  | "cursor"
  | "nodejs"
  | "figma"

type FigurineKey = ImageToyKey | MascotToyKey | ClayTileKey
type ToyId = "github" | "x" | FigurineKey

type ClayStyle = {
  background: string
  bevelColor: string
  rimColor: string
  sheenClass: string
  iconClass: string
}

type ToyLayer = 0 | 1 | 2 | 3

type FigurineBase = {
  xRatio: number
  layer: ToyLayer
  initialAngle: number
}

type ImageFigurineSpec = FigurineBase & {
  kind: "image"
  id: ImageToyKey
  label: string
  src: string
}

type MascotFigurineSpec = FigurineBase & {
  kind: "mascot"
  id: MascotToyKey
  label: string
  Mascot: React.ComponentType<{ className?: string }>
}

type TileFigurineSpec = FigurineBase & {
  kind: "tile"
  id: ClayTileKey
  label: string
  clay: ClayStyle
  Icon: React.ComponentType<{ className?: string }>
}

type FigurineSpec = ImageFigurineSpec | MascotFigurineSpec | TileFigurineSpec

const DARK_TILE_RIM = "rgba(255,255,255,0.12)"
const LIGHT_TILE_RIM = "rgba(37,37,37,0.14)"

const SOCIAL_CLAY: Record<"github" | "x", ClayStyle> = {
  github: {
    background: "linear-gradient(155deg, #32383F 0%, #24292F 58%, #161B22 100%)",
    bevelColor: "rgba(0,0,0,0.54)",
    rimColor: DARK_TILE_RIM,
    sheenClass: "bg-white/15",
    iconClass: "size-5 text-white",
  },
  x: {
    background: "linear-gradient(155deg, #222426 0%, #0F1012 58%, #000000 100%)",
    bevelColor: "rgba(0,0,0,0.62)",
    rimColor: DARK_TILE_RIM,
    sheenClass: "bg-white/14",
    iconClass: "size-4 text-white",
  },
}

const FIGURINES: readonly FigurineSpec[] = [
  {
    kind: "image",
    id: "computer",
    label: "电脑摆件",
    src: "/images/footer/computer.webp",
    xRatio: 0.03,
    layer: 0,
    initialAngle: -0.22,
  },
  {
    kind: "mascot",
    id: "ollama",
    label: "Ollama 羊驼吉祥物摆件",
    Mascot: OllamaLlamaMascot,
    xRatio: 0.098,
    layer: 1,
    initialAngle: 0.17,
  },
  {
    kind: "tile",
    id: "chatgpt",
    label: "ChatGPT 摆件",
    Icon: ChatGptIcon,
    clay: {
      background: "linear-gradient(155deg, #19C37D 0%, #10A37F 58%, #0B7C60 100%)",
      bevelColor: "rgba(5,74,56,0.58)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.12,
    layer: 0,
    initialAngle: 0.24,
  },
  {
    kind: "image",
    id: "golang",
    label: "Golang Gopher 摆件",
    src: "/images/footer/golang.webp",
    xRatio: 0.075,
    layer: 0,
    initialAngle: 0.08,
  },
  {
    kind: "mascot",
    id: "claude",
    label: "Claude Clawd 吉祥物摆件",
    Mascot: ClaudeClawdMascot,
    xRatio: 0.142,
    layer: 1,
    initialAngle: -0.26,
  },
  {
    kind: "image",
    id: "terminal",
    label: "终端摆件",
    src: "/images/footer/terminal.webp",
    xRatio: 0.165,
    layer: 0,
    initialAngle: -0.14,
  },
  {
    kind: "mascot",
    id: "bun",
    label: "Bun 小肉包吉祥物摆件",
    Mascot: BunDumplingMascot,
    xRatio: 0.145,
    layer: 2,
    initialAngle: 0.12,
  },
  {
    kind: "image",
    id: "k8s",
    label: "Kubernetes 摆件",
    src: "/images/footer/k8s.webp",
    xRatio: 0.215,
    layer: 0,
    initialAngle: 0.19,
  },
  {
    kind: "tile",
    id: "nodejs",
    label: "Node.js 摆件",
    Icon: NodeJsIcon,
    clay: {
      background: "linear-gradient(155deg, #4CB64C 0%, #339933 58%, #216E21 100%)",
      bevelColor: "rgba(16,66,16,0.58)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/20",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.19,
    layer: 1,
    initialAngle: 0.13,
  },
  {
    kind: "mascot",
    id: "postgres",
    label: "PostgreSQL Slonik 吉祥物摆件",
    Mascot: PostgresSlonikMascot,
    xRatio: 0.265,
    layer: 0,
    initialAngle: -0.18,
  },
  {
    kind: "tile",
    id: "typescript",
    label: "TypeScript 摆件",
    Icon: TypeScriptIcon,
    clay: {
      background: "linear-gradient(155deg, #4B8FD9 0%, #3178C6 58%, #1E5494 100%)",
      bevelColor: "rgba(16,46,84,0.58)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.31,
    layer: 0,
    initialAngle: 0.12,
  },
  {
    kind: "tile",
    id: "gemini",
    label: "Gemini 摆件",
    Icon: GeminiIcon,
    clay: {
      background: "linear-gradient(155deg, #FFFFFF 0%, #F1F3F4 60%, #E3E6EA 100%)",
      bevelColor: "#CBD2D9",
      rimColor: LIGHT_TILE_RIM,
      sheenClass: "bg-white/75",
      iconClass: "size-5.5",
    },
    xRatio: 0.36,
    layer: 0,
    initialAngle: 0.06,
  },
  {
    kind: "mascot",
    id: "deno",
    label: "Deno 小恐龙吉祥物摆件",
    Mascot: DenoDinoMascot,
    xRatio: 0.335,
    layer: 1,
    initialAngle: -0.16,
  },
  {
    kind: "image",
    id: "docker",
    label: "Docker 鲸鱼摆件",
    src: "/images/footer/docker.webp",
    xRatio: 0.405,
    layer: 0,
    initialAngle: 0.25,
  },
  {
    kind: "tile",
    id: "react",
    label: "React 摆件",
    Icon: ReactIcon,
    clay: {
      background: "linear-gradient(155deg, #2D323D 0%, #20232A 58%, #13151A 100%)",
      bevelColor: "rgba(0,0,0,0.6)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/15",
      iconClass: "size-5.5",
    },
    xRatio: 0.455,
    layer: 0,
    initialAngle: -0.15,
  },
  {
    kind: "tile",
    id: "cloudflare",
    label: "Cloudflare 摆件",
    Icon: CloudflareIcon,
    clay: {
      background: "linear-gradient(155deg, #FA9B43 0%, #F38020 58%, #C95E08 100%)",
      bevelColor: "rgba(128,54,4,0.56)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-5.5 text-white",
    },
    xRatio: 0.478,
    layer: 1,
    initialAngle: 0.21,
  },
  {
    kind: "tile",
    id: "tailwind",
    label: "Tailwind CSS 摆件",
    Icon: TailwindIcon,
    clay: {
      background: "linear-gradient(155deg, #1E293B 0%, #0F172A 58%, #070C17 100%)",
      bevelColor: "rgba(0,0,0,0.6)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/16",
      iconClass: "size-5.5",
    },
    xRatio: 0.5,
    layer: 0,
    initialAngle: 0.18,
  },
  {
    kind: "tile",
    id: "vercel",
    label: "Vercel 摆件",
    Icon: VercelIcon,
    clay: {
      background: "linear-gradient(155deg, #262626 0%, #111111 58%, #000000 100%)",
      bevelColor: "rgba(0,0,0,0.62)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/14",
      iconClass: "size-4.5 text-white",
    },
    xRatio: 0.55,
    layer: 0,
    initialAngle: -0.24,
  },
  {
    kind: "tile",
    id: "redis",
    label: "Redis 摆件",
    Icon: RedisIcon,
    clay: {
      background: "linear-gradient(155deg, #EE5247 0%, #DC382D 58%, #A82219 100%)",
      bevelColor: "rgba(104,16,10,0.58)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.595,
    layer: 0,
    initialAngle: 0.11,
  },
  {
    kind: "tile",
    id: "figma",
    label: "Figma 摆件",
    Icon: FigmaIcon,
    clay: {
      background: "linear-gradient(155deg, #2F2F2F 0%, #1E1E1E 58%, #111111 100%)",
      bevelColor: "rgba(0,0,0,0.62)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/16",
      iconClass: "size-5",
    },
    xRatio: 0.62,
    layer: 1,
    initialAngle: -0.19,
  },
  {
    kind: "tile",
    id: "supabase",
    label: "Supabase 摆件",
    Icon: SupabaseIcon,
    clay: {
      background: "linear-gradient(155deg, #2B2B2B 0%, #1C1C1C 58%, #0F0F0F 100%)",
      bevelColor: "rgba(0,0,0,0.62)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/15",
      iconClass: "size-5",
    },
    xRatio: 0.645,
    layer: 0,
    initialAngle: -0.09,
  },
  {
    kind: "mascot",
    id: "qwen",
    label: "通义千问 Qwen 吉祥物摆件",
    Mascot: QwenMascot,
    xRatio: 0.69,
    layer: 0,
    initialAngle: 0.16,
  },
  {
    kind: "mascot",
    id: "deepseek",
    label: "DeepSeek 鲸鱼吉祥物摆件",
    Mascot: DeepSeekWhaleMascot,
    xRatio: 0.74,
    layer: 0,
    initialAngle: -0.11,
  },
  {
    kind: "mascot",
    id: "python",
    label: "Python 双蟒吉祥物摆件",
    Mascot: PythonMascot,
    xRatio: 0.762,
    layer: 1,
    initialAngle: 0.26,
  },
  {
    kind: "image",
    id: "linux",
    label: "Linux Tux 企鹅摆件",
    src: "/images/footer/linux.webp",
    xRatio: 0.785,
    layer: 0,
    initialAngle: 0.18,
  },
  {
    kind: "tile",
    id: "git",
    label: "Git 摆件",
    Icon: GitBranchIcon,
    clay: {
      background: "linear-gradient(155deg, #F66A4E 0%, #F05032 58%, #C93B20 100%)",
      bevelColor: "rgba(128,32,14,0.54)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.785,
    layer: 2,
    initialAngle: -0.28,
  },
  {
    kind: "mascot",
    id: "rex",
    label: "Rex 恐龙吉祥物摆件",
    Mascot: RexieMascot,
    xRatio: 0.808,
    layer: 1,
    initialAngle: -0.15,
  },
  {
    kind: "tile",
    id: "zhipu",
    label: "智谱 GLM 摆件",
    Icon: ZhipuGlmIcon,
    clay: {
      background: "linear-gradient(155deg, #5C80FF 0%, #4268FA 58%, #2546D4 100%)",
      bevelColor: "rgba(20,38,128,0.58)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/22",
      iconClass: "size-4.5 text-white",
    },
    xRatio: 0.812,
    layer: 3,
    initialAngle: 0.27,
  },
  {
    kind: "mascot",
    id: "rust",
    label: "Rust Ferris 螃蟹吉祥物摆件",
    Mascot: RustFerrisMascot,
    xRatio: 0.83,
    layer: 0,
    initialAngle: -0.07,
  },
  {
    kind: "tile",
    id: "cursor",
    label: "Cursor 摆件",
    Icon: CursorIcon,
    clay: {
      background: "linear-gradient(155deg, #262626 0%, #121212 58%, #050505 100%)",
      bevelColor: "rgba(0,0,0,0.64)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/14",
      iconClass: "size-5",
    },
    xRatio: 0.835,
    layer: 2,
    initialAngle: 0.14,
  },
  {
    kind: "tile",
    id: "nextjs",
    label: "Next.js 摆件",
    Icon: NextJsIcon,
    clay: {
      background: "linear-gradient(155deg, #FFFFFF 0%, #F4F4F5 60%, #E4E4E7 100%)",
      bevelColor: "#C8C8CE",
      rimColor: LIGHT_TILE_RIM,
      sheenClass: "bg-white/75",
      iconClass: "size-5 text-black",
    },
    xRatio: 0.855,
    layer: 1,
    initialAngle: 0.13,
  },
  {
    kind: "mascot",
    id: "huggingface",
    label: "Hugging Face 吉祥物摆件",
    Mascot: HuggingFaceMascot,
    xRatio: 0.875,
    layer: 0,
    initialAngle: 0.23,
  },
  {
    kind: "tile",
    id: "kimi",
    label: "Kimi 摆件",
    Icon: KimiIcon,
    clay: {
      background: "linear-gradient(155deg, #23252A 0%, #111215 58%, #050507 100%)",
      bevelColor: "rgba(0,0,0,0.62)",
      rimColor: DARK_TILE_RIM,
      sheenClass: "bg-white/16",
      iconClass: "size-5 text-white",
    },
    xRatio: 0.885,
    layer: 2,
    initialAngle: 0.22,
  },
  {
    kind: "mascot",
    id: "minimax",
    label: "MiniMax 海螺吉祥物摆件",
    Mascot: MiniMaxConchMascot,
    xRatio: 0.902,
    layer: 1,
    initialAngle: -0.21,
  },
  {
    kind: "image",
    id: "keycap",
    label: "机械键帽摆件",
    src: "/images/footer/keycap.webp",
    xRatio: 0.92,
    layer: 0,
    initialAngle: 0.11,
  },
  {
    kind: "image",
    id: "ai",
    label: "AI 芯片摆件",
    src: "/images/footer/ai.webp",
    xRatio: 0.965,
    layer: 0,
    initialAngle: -0.24,
  },
] as const

const SOCIAL_META: Record<"github" | "x", { tilt: number; phase: number }> = {
  github: { tilt: -0.09, phase: 0 },
  x: { tilt: 0.09, phase: Math.PI * 0.85 },
}

type BodyState = {
  id: ToyId
  kind: "social" | "figurine"
  x: number
  y: number
  prevX: number
  prevY: number
  prevAngle: number
  vx: number
  vy: number
  angle: number
  omega: number
  radius: number
  floating: boolean
  sleeping: boolean
  stillFrames: number
  paintX: number
  paintY: number
  paintAngle: number
  paintGrabbed: boolean | null
}

type DragState = {
  id: ToyId
  pointerId: number
  startX: number
  startY: number
  offsetX: number
  offsetY: number
  lastMoveT: number
  moved: boolean
  samples: Array<{ x: number; y: number; t: number }>
}

const FLOOR_INSET = 4
const CEILING_OFFSET = -48
const GRAVITY = 1550
const FLOOR_BOUNCE = 0.5
const WALL_BOUNCE = 0.58
const CEILING_BOUNCE = 0.52
const MAX_SPEED = 2000
const WAKE_SPEED = 55

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value))
}

function normalizeAngle(rad: number) {
  let a = (rad + Math.PI) % (Math.PI * 2)
  if (a < 0) a += Math.PI * 2
  return a - Math.PI
}

function wakeBody(body: BodyState) {
  body.sleeping = false
  body.stillFrames = 0
}

function getSocialFloatPos(id: "github" | "x", width: number) {
  const desktop = width >= 768
  if (desktop) {
    return { x: id === "github" ? 20 : 70, y: 24 }
  }
  return { x: id === "github" ? width / 2 - 22 : width / 2 + 22, y: 18 }
}

function resolveStaticSettlement(
  figs: BodyState[],
  layers: ReadonlyArray<ToyLayer>,
  width: number,
  floorY: number,
) {
  for (let pass = 0; pass < 26; pass++) {
    for (let i = 0; i < figs.length; i++) {
      if (layers[i] > 0) {
        figs[i].y = Math.min(floorY, figs[i].y + 2.4)
      }
    }
    for (let i = 0; i < figs.length; i++) {
      const a = figs[i]
      const layerA = layers[i]
      for (let j = i + 1; j < figs.length; j++) {
        const b = figs[j]
        const layerB = layers[j]
        const dx = b.x - a.x
        const dy = b.y - a.y
        const minDist = a.radius + b.radius - 2
        if (Math.abs(dx) >= minDist || Math.abs(dy) >= minDist) continue
        const distSq = dx * dx + dy * dy
        if (distSq >= minDist * minDist) continue
        const dist = Math.sqrt(distSq) || 0.001
        const nx = dx / dist
        const ny = dy / dist
        const overlap = minDist - dist
        const weightA = layerA < layerB ? 0.15 : layerA > layerB ? 0.85 : 0.5
        const weightB = 1 - weightA
        a.x -= nx * overlap * weightA
        a.y -= ny * overlap * weightA
        b.x += nx * overlap * weightB
        b.y += ny * overlap * weightB
      }
    }
    for (let i = 0; i < figs.length; i++) {
      const fig = figs[i]
      fig.x = clamp(fig.x, fig.radius + 2, Math.max(fig.radius + 2, width - fig.radius - 2))
      fig.y = layers[i] === 0 ? floorY : clamp(fig.y, CEILING_OFFSET + fig.radius, floorY)
    }
  }
  for (const fig of figs) {
    fig.vx = 0
    fig.vy = 0
    fig.omega = 0
    fig.prevX = fig.x
    fig.prevY = fig.y
    fig.sleeping = true
    fig.stillFrames = 0
  }
}

function createInitialBodies(width: number, height: number): BodyState[] {
  const small = width < 640
  const mobileLayout = width < 768
  const radius = small ? 14 : 20
  const floorY = height - FLOOR_INSET - radius

  const socials: BodyState[] = (["github", "x"] as const).map((id) => {
    const pos = getSocialFloatPos(id, width)
    return {
      id,
      kind: "social",
      x: pos.x,
      y: pos.y,
      prevX: pos.x,
      prevY: pos.y,
      prevAngle: SOCIAL_META[id].tilt,
      vx: 0,
      vy: 0,
      angle: SOCIAL_META[id].tilt,
      omega: 0,
      radius,
      floating: true,
      sleeping: false,
      stillFrames: 0,
      paintX: Number.NaN,
      paintY: Number.NaN,
      paintAngle: Number.NaN,
      paintGrabbed: null,
    }
  })

  const keptFloorIndices = new Set<number>()
  if (mobileLayout) {
    const maxFloorSlots = Math.max(7, Math.floor((width - 8) / (radius * 1.9)))
    const baseIndices = FIGURINES.map((spec, idx) => ({ spec, idx }))
      .filter(({ spec }) => spec.layer === 0)
      .sort((a, b) => a.spec.xRatio - b.spec.xRatio)
      .map(({ idx }) => idx)

    if (maxFloorSlots >= baseIndices.length) {
      for (const idx of baseIndices) keptFloorIndices.add(idx)
    } else {
      for (let k = 0; k < maxFloorSlots; k++) {
        const pick = Math.round((k * (baseIndices.length - 1)) / Math.max(1, maxFloorSlots - 1))
        const pickedIdx = baseIndices[pick]
        if (pickedIdx !== undefined) keptFloorIndices.add(pickedIdx)
      }
    }
  }

  const effectiveLayers: ToyLayer[] = []
  const figs: BodyState[] = FIGURINES.map((spec, idx) => {
    let effectiveLayer: ToyLayer = spec.layer
    if (mobileLayout) {
      if (spec.layer === 0) {
        effectiveLayer = keptFloorIndices.has(idx) ? 0 : 1
      } else if (spec.xRatio >= 0.32 && spec.xRatio <= 0.68) {
        effectiveLayer = 1
      } else {
        effectiveLayer = Math.min(3, spec.layer + 1) as ToyLayer
      }
    }
    effectiveLayers.push(effectiveLayer)

    const x = clamp(width * spec.xRatio, radius + 4, Math.max(radius + 4, width - radius - 4))
    const targetY =
      effectiveLayer === 0
        ? floorY
        : effectiveLayer === 1
          ? floorY - radius * 1.6
          : effectiveLayer === 2
            ? floorY - radius * 3.1
            : floorY - radius * 4.45
    const y = clamp(targetY, CEILING_OFFSET + radius, floorY)

    return {
      id: spec.id,
      kind: "figurine",
      x,
      y,
      prevX: x,
      prevY: y,
      prevAngle: spec.initialAngle,
      vx: 0,
      vy: 0,
      angle: spec.initialAngle,
      omega: 0,
      radius,
      floating: false,
      sleeping: true,
      stillFrames: 0,
      paintX: Number.NaN,
      paintY: Number.NaN,
      paintAngle: Number.NaN,
      paintGrabbed: null,
    }
  })

  resolveStaticSettlement(figs, effectiveLayers, width, floorY)
  return [...socials, ...figs]
}

function applyHopImpulse(body: BodyState) {
  wakeBody(body)
  body.vy = -420
  body.vx += (Math.random() - 0.5) * 180
  body.omega = (Math.random() - 0.5) * 8
}

function ClayTileFace({
  clay,
  children,
}: {
  clay: ClayStyle
  children: React.ReactNode
}) {
  return (
    <span
      className="pointer-events-none relative flex size-full items-center justify-center overflow-hidden rounded-[9px] sm:rounded-[12px]"
      style={{
        background: clay.background,
        boxShadow: `inset 0 0 0 1px ${clay.rimColor}, inset 0 2px 2px rgba(255,255,255,0.28), inset 0 -4px 0 ${clay.bevelColor}, inset 0 -1px 2px rgba(0,0,0,0.22)`,
      }}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-1.5 top-0.5 h-2 rounded-full blur-[1px]",
          clay.sheenClass,
        )}
      />
      <span className="pointer-events-none relative z-10 -translate-y-[1.5px] scale-[0.84] drop-shadow-[0_1.5px_1px_rgba(0,0,0,0.32)] sm:scale-100">
        {children}
      </span>
    </span>
  )
}

export function FooterPhysics({
  githubUrl,
  twitterUrl,
}: {
  githubUrl: string
  twitterUrl: string
}) {
  const reduceMotion = useReducedMotion() ?? false
  const stageRef = React.useRef<HTMLDivElement>(null)
  const itemRefs = React.useRef<Partial<Record<ToyId, HTMLElement>>>({})

  const bodiesRef = React.useRef<BodyState[]>([])
  const stageSizeRef = React.useRef({ width: 0, height: 128 })
  const dragRef = React.useRef<DragState | null>(null)
  const suppressClickUntilRef = React.useRef<Record<string, number>>({})
  const dropTimersRef = React.useRef<number[]>([])
  const inViewRef = React.useRef(false)
  const initializedRef = React.useRef(false)
  const hasInteractedRef = React.useRef(false)
  const simTimeRef = React.useRef(0)
  const wakeLoopRef = React.useRef<() => void>(() => {})

  const clearTimers = React.useCallback(() => {
    for (const id of dropTimersRef.current) {
      window.clearTimeout(id)
    }
    dropTimersRef.current = []
  }, [])

  const paintBodies = React.useCallback(() => {
    const t = simTimeRef.current
    const { width } = stageSizeRef.current
    const activeDragId = dragRef.current?.id ?? null

    for (const body of bodiesRef.current) {
      const grabbed = activeDragId === body.id
      if (
        body.sleeping &&
        !grabbed &&
        !Number.isNaN(body.paintX) &&
        body.paintGrabbed === false
      ) {
        continue
      }

      const el = itemRefs.current[body.id]
      if (!el) continue

      const socialId = body.id === "github" || body.id === "x" ? body.id : null
      const bob =
        body.floating && !reduceMotion && socialId
          ? Math.sin(t * 2.4 + SOCIAL_META[socialId].phase) * 3.5
          : 0
      const basePos = body.floating && socialId ? getSocialFloatPos(socialId, width) : null
      const x = basePos ? basePos.x : body.x
      const y = basePos ? basePos.y + bob : body.y

      if (body.paintGrabbed !== grabbed) {
        body.paintGrabbed = grabbed
        el.style.zIndex = grabbed ? "30" : "10"
      }

      if (el.style.opacity !== "1") {
        el.style.opacity = "1"
        el.style.pointerEvents = "auto"
      }

      if (
        Number.isNaN(body.paintX) ||
        Math.abs(x - body.paintX) >= 0.05 ||
        Math.abs(y - body.paintY) >= 0.05 ||
        Math.abs(body.angle - body.paintAngle) >= 0.001 ||
        grabbed !== (el.dataset.grabbed === "1")
      ) {
        body.paintX = x
        body.paintY = y
        body.paintAngle = body.angle
        el.dataset.grabbed = grabbed ? "1" : "0"
        el.style.transform = `translate3d(${(x - body.radius).toFixed(2)}px, ${(y - body.radius).toFixed(2)}px, 0) rotate(${body.angle.toFixed(4)}rad)${grabbed ? " scale(1.08)" : ""}`
      }
    }
  }, [reduceMotion])

  const releaseBodyFromFloat = React.useCallback(
    (id: "github" | "x", spinSign: number) => {
      const body = bodiesRef.current.find((b) => b.id === id)
      if (!body || !body.floating) return
      const { width } = stageSizeRef.current
      const pos = getSocialFloatPos(id, width)
      const t = simTimeRef.current
      const bob = reduceMotion ? 0 : Math.sin(t * 2.4 + SOCIAL_META[id].phase) * 3.5
      body.x = pos.x
      body.y = pos.y + bob
      body.floating = false
      wakeBody(body)
      body.vy = 40
      body.omega = spinSign * 2.4
    },
    [reduceMotion],
  )

  const triggerSocialDrop = React.useCallback(
    (hoveredId: "github" | "x") => {
      if (reduceMotion) return
      hasInteractedRef.current = true
      const siblingId: "github" | "x" = hoveredId === "github" ? "x" : "github"
      const hoveredBody = bodiesRef.current.find((b) => b.id === hoveredId)
      const siblingBody = bodiesRef.current.find((b) => b.id === siblingId)
      if (!hoveredBody?.floating && !siblingBody?.floating) return

      releaseBodyFromFloat(hoveredId, hoveredId === "github" ? -1 : 1)
      wakeLoopRef.current()

      if (siblingBody?.floating) {
        const timer = window.setTimeout(() => {
          releaseBodyFromFloat(siblingId, siblingId === "github" ? -1 : 1)
          wakeLoopRef.current()
        }, 90)
        dropTimersRef.current.push(timer)
      }
    },
    [reduceMotion, releaseBodyFromFloat],
  )

  React.useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    itemRefs.current = {}
    for (const node of stage.querySelectorAll<HTMLElement>("[data-toy-id]")) {
      const id = node.dataset.toyId as ToyId | undefined
      if (id) itemRefs.current[id] = node
    }

    let rafId = 0
    let lastTs = 0

    const syncSize = () => {
      const rect = stage.getBoundingClientRect()
      if (rect.width <= 0 || rect.height <= 0) return
      const prevW = stageSizeRef.current.width
      const prevH = stageSizeRef.current.height
      if (
        initializedRef.current &&
        Math.abs(rect.width - prevW) < 0.5 &&
        Math.abs(rect.height - prevH) < 0.5
      ) {
        return
      }
      stageSizeRef.current = { width: rect.width, height: rect.height }
      const radius = rect.width < 640 ? 14 : 20

      if (!initializedRef.current) {
        initializedRef.current = true
        bodiesRef.current = createInitialBodies(rect.width, rect.height)
        paintBodies()
        return
      }

      if (
        !hasInteractedRef.current &&
        (Math.abs(rect.width - prevW) > 1 || Math.abs(rect.height - prevH) > 1)
      ) {
        bodiesRef.current = createInitialBodies(rect.width, rect.height)
        paintBodies()
        return
      }

      const scaleX = prevW > 0 ? rect.width / prevW : 1
      for (const body of bodiesRef.current) {
        body.radius = radius
        body.paintX = Number.NaN
        if (body.floating && (body.id === "github" || body.id === "x")) {
          const pos = getSocialFloatPos(body.id, rect.width)
          body.x = pos.x
          body.y = pos.y
        } else {
          body.x = clamp(
            body.x * scaleX,
            body.radius,
            Math.max(body.radius, rect.width - body.radius),
          )
          body.y = clamp(
            body.y,
            CEILING_OFFSET + body.radius,
            rect.height - FLOOR_INSET - body.radius,
          )
          body.prevX = body.x
          body.prevY = body.y
          wakeBody(body)
        }
      }
      paintBodies()
    }

    const stepPhysics = (rawDt: number): boolean => {
      const { width, height } = stageSizeRef.current
      if (width <= 0 || height <= 0) return false

      const clampedDt = Math.min(rawDt, 0.033)
      simTimeRef.current += clampedDt

      const bodies = bodiesRef.current
      const drag = dragRef.current
      const hasAwakePhysics =
        drag !== null || bodies.some((b) => !b.floating && !b.sleeping)
      if (!hasAwakePhysics) {
        paintBodies()
        return bodies.some((b) => b.floating)
      }

      for (const body of bodies) {
        body.prevX = body.x
        body.prevY = body.y
        body.prevAngle = body.angle
      }

      const substeps = 3
      const dt = clampedDt / substeps
      const dragDamp = Math.pow(0.65, dt * 60)
      const floorDamp = Math.pow(0.8, dt * 60)
      const uprightDamp = Math.pow(0.75, dt * 60)

      for (let s = 0; s < substeps; s++) {
        for (const body of bodies) {
          if (body.floating || body.sleeping) continue
          if (drag && drag.id === body.id) {
            body.vx *= dragDamp
            body.vy *= dragDamp
            continue
          }

          body.vy += GRAVITY * dt
          body.x += body.vx * dt
          body.y += body.vy * dt
          body.angle += body.omega * dt

          const floorY = height - FLOOR_INSET - body.radius
          const ceilingY = CEILING_OFFSET + body.radius
          if (body.y >= floorY) {
            body.y = floorY
            if (Math.abs(body.vy) < 48) {
              body.vy = 0
            } else {
              body.vy = -body.vy * FLOOR_BOUNCE
            }
            body.vx *= floorDamp
            if (Math.abs(body.vx) < 6) body.vx = 0
            body.omega =
              Math.abs(body.vx) > 0
                ? (body.vx / Math.max(body.radius, 1)) * 0.45
                : body.omega * uprightDamp
          } else if (body.y <= ceilingY) {
            body.y = ceilingY
            body.vy = Math.abs(body.vy) * CEILING_BOUNCE
            body.omega *= 0.8
          }

          // Overdamped upright correction so stacked/slow toys never rock or oscillate
          if (Math.hypot(body.vx, body.vy) < 60) {
            const norm = normalizeAngle(body.angle)
            const target = clamp(norm, -0.24, 0.24)
            body.angle = norm + (target - norm) * Math.min(1, dt * 8)
            body.omega *= uprightDamp
          }

          if (body.x <= body.radius) {
            body.x = body.radius
            body.vx = Math.abs(body.vx) * WALL_BOUNCE
            body.omega *= -0.7
          } else if (body.x >= width - body.radius) {
            body.x = width - body.radius
            body.vx = -Math.abs(body.vx) * WALL_BOUNCE
            body.omega *= -0.7
          }
        }

        for (let i = 0; i < bodies.length; i++) {
          const a = bodies[i]
          if (!a || a.floating) continue
          for (let j = i + 1; j < bodies.length; j++) {
            const b = bodies[j]
            if (!b || b.floating) continue
            if (a.sleeping && b.sleeping) continue

            const dx = b.x - a.x
            const dy = b.y - a.y
            const minDist = a.radius + b.radius - 2
            if (Math.abs(dx) >= minDist || Math.abs(dy) >= minDist) continue

            const distSq = dx * dx + dy * dy
            if (distSq >= minDist * minDist) continue

            const dist = Math.sqrt(distSq) || 0.001
            const nx = dx / dist
            const ny = dy / dist
            const overlap = minDist - dist

            const aHeld = drag?.id === a.id
            const bHeld = drag?.id === b.id
            if (aHeld && bHeld) continue

            // Awake vs sleeping: static obstacle when slow, wake sleeping body on strong hit
            if (a.sleeping !== b.sleeping) {
              const awake = a.sleeping ? b : a
              const asleep = a.sleeping ? a : b
              const sign = a.sleeping ? 1 : -1
              const awakeHeld = drag?.id === awake.id
              const impactSpeed = Math.hypot(awake.vx, awake.vy)

              if (impactSpeed <= WAKE_SPEED && !awakeHeld) {
                awake.x += sign * nx * overlap
                awake.y += sign * ny * overlap
                awake.x = clamp(awake.x, awake.radius, Math.max(awake.radius, width - awake.radius))
                awake.y = clamp(
                  awake.y,
                  CEILING_OFFSET + awake.radius,
                  height - FLOOR_INSET - awake.radius,
                )

                const inwardNx = sign * nx
                const inwardNy = sign * ny
                const vn = awake.vx * inwardNx + awake.vy * inwardNy
                if (vn < 0) {
                  awake.vx -= vn * inwardNx
                  awake.vy -= vn * inwardNy
                }
                awake.vx *= 0.72
                awake.vy *= 0.92
                awake.omega *= 0.6
                if (Math.abs(awake.vx) < 12 && Math.abs(awake.vy) < 18) {
                  awake.vx = 0
                  awake.vy = 0
                  awake.omega = 0
                }
                continue
              }

              wakeBody(asleep)
            }

            if (aHeld) {
              b.x += nx * overlap
              b.y += ny * overlap
            } else if (bHeld) {
              a.x -= nx * overlap
              a.y -= ny * overlap
            } else {
              a.x -= nx * overlap * 0.5
              a.y -= ny * overlap * 0.5
              b.x += nx * overlap * 0.5
              b.y += ny * overlap * 0.5
            }

            if (!aHeld) {
              a.x = clamp(a.x, a.radius, Math.max(a.radius, width - a.radius))
              a.y = clamp(a.y, CEILING_OFFSET + a.radius, height - FLOOR_INSET - a.radius)
            }
            if (!bHeld) {
              b.x = clamp(b.x, b.radius, Math.max(b.radius, width - b.radius))
              b.y = clamp(b.y, CEILING_OFFSET + b.radius, height - FLOOR_INSET - b.radius)
            }

            const rvx = b.vx - a.vx
            const rvy = b.vy - a.vy
            const velAlongNormal = rvx * nx + rvy * ny
            if (velAlongNormal > 0) continue

            const lowImpact = Math.abs(velAlongNormal) < 50
            const restitution = lowImpact ? 0 : 0.56
            const impulse = -(1 + restitution) * velAlongNormal * (aHeld || bHeld ? 1 : 0.5)
            if (!aHeld) {
              a.vx -= impulse * nx
              a.vy -= impulse * ny
            }
            if (!bHeld) {
              b.vx += impulse * nx
              b.vy += impulse * ny
            }

            // Strong tangential friction stops stacked toys from slipping & rolling endlessly
            const tx = -ny
            const ty = nx
            const vt = rvx * tx + rvy * ty
            const jt = -vt * 0.42 * (aHeld || bHeld ? 1 : 0.5)
            if (!aHeld) {
              a.vx -= jt * tx
              a.vy -= jt * ty
              a.omega = lowImpact ? a.omega * 0.76 : a.omega + ((vt * 0.006) / Math.max(a.radius, 1)) * 16
            }
            if (!bHeld) {
              b.vx += jt * tx
              b.vy += jt * ty
              b.omega = lowImpact ? b.omega * 0.76 : b.omega - ((vt * 0.006) / Math.max(b.radius, 1)) * 16
            }
          }
        }
      }

      let anyActive = drag !== null
      for (const body of bodies) {
        if (body.floating) {
          anyActive = true
          continue
        }
        if (body.sleeping) continue
        if (drag && drag.id === body.id) {
          body.stillFrames = 0
          continue
        }

        const delta = Math.hypot(body.x - body.prevX, body.y - body.prevY)
        const angDelta = Math.abs(body.angle - body.prevAngle)
        if (delta < 0.35 && angDelta < 0.012 && Math.abs(body.vy) < 25) {
          body.stillFrames += 1
          if (body.stillFrames >= 8) {
            body.vx = 0
            body.vy = 0
            body.omega = 0
            body.sleeping = true
            continue
          }
        } else {
          body.stillFrames = 0
        }
        anyActive = true
      }

      paintBodies()
      return anyActive
    }

    const tick = (ts: number) => {
      rafId = 0
      if (!inViewRef.current || document.hidden || reduceMotion) return
      if (!lastTs) {
        lastTs = ts
        rafId = window.requestAnimationFrame(tick)
        return
      }
      const rawDt = (ts - lastTs) / 1000
      lastTs = ts
      if (stepPhysics(rawDt)) {
        rafId = window.requestAnimationFrame(tick)
      }
    }

    const syncLoop = () => {
      if (reduceMotion) return
      if (inViewRef.current && !document.hidden) {
        if (!rafId) {
          lastTs = 0
          rafId = window.requestAnimationFrame(tick)
        }
      } else {
        if (dragRef.current) {
          dragRef.current = null
          paintBodies()
        }
        if (rafId) {
          window.cancelAnimationFrame(rafId)
          rafId = 0
        }
      }
    }

    const clearStaleDrag = () => {
      if (!dragRef.current) return
      dragRef.current = null
      paintBodies()
      syncLoop()
    }

    wakeLoopRef.current = syncLoop

    const resizeObserver = new ResizeObserver(() => {
      syncSize()
      syncLoop()
    })
    resizeObserver.observe(stage)

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry?.isIntersecting ?? false
        syncLoop()
      },
      { threshold: 0.15 },
    )
    intersectionObserver.observe(stage)

    document.addEventListener("visibilitychange", syncLoop)
    window.addEventListener("blur", clearStaleDrag)
    syncSize()

    return () => {
      wakeLoopRef.current = () => {}
      dragRef.current = null
      if (rafId) window.cancelAnimationFrame(rafId)
      document.removeEventListener("visibilitychange", syncLoop)
      window.removeEventListener("blur", clearStaleDrag)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      clearTimers()
    }
  }, [clearTimers, paintBodies, reduceMotion])

  const getStageCoords = (clientX: number, clientY: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return { x: clientX, y: clientY }
    return { x: clientX - rect.left, y: clientY - rect.top }
  }

  const onToyPointerDown = (id: ToyId, event: React.PointerEvent<HTMLElement>) => {
    if (reduceMotion) return
    if (event.pointerType === "mouse" && event.button !== 0) return

    hasInteractedRef.current = true
    const body = bodiesRef.current.find((b) => b.id === id)
    if (!body) return

    if (body.floating) {
      if (body.id === "github" || body.id === "x") {
        const { width } = stageSizeRef.current
        const base = getSocialFloatPos(body.id, width)
        const bob = Math.sin(simTimeRef.current * 2.4 + SOCIAL_META[body.id].phase) * 3.5
        body.x = base.x
        body.y = base.y + bob
      }
      body.floating = false
    }

    wakeBody(body)
    body.vx = 0
    body.vy = 0
    body.omega = 0

    const pos = getStageCoords(event.clientX, event.clientY)
    const now = performance.now()
    dragRef.current = {
      id,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: body.x - pos.x,
      offsetY: body.y - pos.y,
      lastMoveT: now,
      moved: false,
      samples: [{ x: pos.x, y: pos.y, t: now }],
    }

    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      // Ignore synthetic events without active pointer capture support
    }
    paintBodies()
    wakeLoopRef.current()
  }

  const onToyPointerMove = (id: ToyId, event: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== id || drag.pointerId !== event.pointerId) return
    const body = bodiesRef.current.find((b) => b.id === id)
    if (!body) return

    const distMoved = Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY)
    if (distMoved >= 6) {
      drag.moved = true
    }

    const pos = getStageCoords(event.clientX, event.clientY)
    const now = performance.now()
    drag.samples.push({ x: pos.x, y: pos.y, t: now })
    const cutoff = now - 90
    while (drag.samples.length > 2 && drag.samples[0].t < cutoff) {
      drag.samples.shift()
    }

    const { width, height } = stageSizeRef.current
    const prevX = body.x
    const prevY = body.y
    const dt = Math.max((now - drag.lastMoveT) / 1000, 0.008)
    drag.lastMoveT = now

    body.x = clamp(pos.x + drag.offsetX, body.radius, Math.max(body.radius, width - body.radius))
    body.y = clamp(
      pos.y + drag.offsetY,
      CEILING_OFFSET + body.radius,
      height - FLOOR_INSET - body.radius,
    )
    const dx = body.x - prevX
    const dy = body.y - prevY
    body.vx = clamp(dx / dt, -MAX_SPEED, MAX_SPEED)
    body.vy = clamp(dy / dt, -MAX_SPEED, MAX_SPEED)
    body.angle = clamp(dx * 0.035, -0.45, 0.45)
    paintBodies()
  }

  const endToyDrag = (id: ToyId, event: React.PointerEvent<HTMLElement>) => {
    const drag = dragRef.current
    if (!drag || drag.id !== id || drag.pointerId !== event.pointerId) return
    dragRef.current = null

    if (drag.moved && (id === "github" || id === "x")) {
      suppressClickUntilRef.current[id] = performance.now() + 120
    }

    const body = bodiesRef.current.find((b) => b.id === id)
    if (!body) return

    const now = performance.now()
    const first = drag.samples[0]
    const last = drag.samples[drag.samples.length - 1]
    const spanMs = first && last ? last.t - first.t : 0
    let vx = 0
    let vy = 0
    if (spanMs > 4 && first && last && now - last.t <= 90) {
      vx = ((last.x - first.x) / spanMs) * 1000
      vy = ((last.y - first.y) / spanMs) * 1000
    }

    if (!drag.moved && body.kind === "figurine") {
      applyHopImpulse(body)
    } else {
      wakeBody(body)
      body.vx = clamp(vx, -MAX_SPEED, MAX_SPEED)
      body.vy = clamp(vy, -MAX_SPEED, MAX_SPEED)
      body.omega = clamp(body.vx * 0.008, -14, 14)
    }
    paintBodies()
    wakeLoopRef.current()

    try {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
    } catch {
      // Ignore release errors when pointer already detached
    }
  }

  const hopFigurine = (id: FigurineKey) => {
    if (reduceMotion) return
    hasInteractedRef.current = true
    const body = bodiesRef.current.find((b) => b.id === id)
    if (!body) return
    applyHopImpulse(body)
    wakeLoopRef.current()
  }

  const tileBodyClass = cn(
    "absolute top-0 left-0 size-7 select-none touch-none opacity-0 drop-shadow-[0_6px_10px_rgba(0,0,0,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-footer-foreground sm:size-10",
    reduceMotion ? "cursor-default" : "cursor-grab active:cursor-grabbing",
  )

  return (
    <div
      ref={stageRef}
      className="relative mt-4 h-36 w-full select-none sm:mt-5 sm:h-32"
      aria-label="页脚物理摆件互动区"
    >
      <a
        data-toy-id="github"
        href={githubUrl}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        aria-label="GitHub（悬停掉落，可拖拽把玩）"
        className={tileBodyClass}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") triggerSocialDrop("github")
        }}
        onPointerDown={(event) => onToyPointerDown("github", event)}
        onPointerMove={(event) => onToyPointerMove("github", event)}
        onPointerUp={(event) => endToyDrag("github", event)}
        onPointerCancel={(event) => endToyDrag("github", event)}
        onLostPointerCapture={(event) => endToyDrag("github", event)}
        onClick={(event) => {
          const until = suppressClickUntilRef.current.github ?? 0
          delete suppressClickUntilRef.current.github
          if (performance.now() < until) {
            event.preventDefault()
          }
        }}
      >
        <ClayTileFace clay={SOCIAL_CLAY.github}>
          <GitHubIcon className={SOCIAL_CLAY.github.iconClass} />
        </ClayTileFace>
      </a>

      <a
        data-toy-id="x"
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        aria-label="X（悬停掉落，可拖拽把玩）"
        className={tileBodyClass}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") triggerSocialDrop("x")
        }}
        onPointerDown={(event) => onToyPointerDown("x", event)}
        onPointerMove={(event) => onToyPointerMove("x", event)}
        onPointerUp={(event) => endToyDrag("x", event)}
        onPointerCancel={(event) => endToyDrag("x", event)}
        onLostPointerCapture={(event) => endToyDrag("x", event)}
        onClick={(event) => {
          const until = suppressClickUntilRef.current.x ?? 0
          delete suppressClickUntilRef.current.x
          if (performance.now() < until) {
            event.preventDefault()
          }
        }}
      >
        <ClayTileFace clay={SOCIAL_CLAY.x}>
          <XIcon className={SOCIAL_CLAY.x.iconClass} />
        </ClayTileFace>
      </a>

      {FIGURINES.map((item) => (
        <div
          key={item.id}
          data-toy-id={item.id}
          role="button"
          tabIndex={0}
          aria-label={`${item.label}（可拖拽把玩）`}
          className={tileBodyClass}
          onPointerDown={(event) => onToyPointerDown(item.id, event)}
          onPointerMove={(event) => onToyPointerMove(item.id, event)}
          onPointerUp={(event) => endToyDrag(item.id, event)}
          onPointerCancel={(event) => endToyDrag(item.id, event)}
          onLostPointerCapture={(event) => endToyDrag(item.id, event)}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              event.preventDefault()
              hopFigurine(item.id)
            }
          }}
        >
          {item.kind === "image" ? (
            <Image
              src={item.src}
              alt=""
              width={40}
              height={40}
              unoptimized
              draggable={false}
              className="pointer-events-none size-full object-contain"
            />
          ) : item.kind === "mascot" ? (
            <item.Mascot className="pointer-events-none size-full" />
          ) : (
            <ClayTileFace clay={item.clay}>
              <item.Icon className={item.clay.iconClass} />
            </ClayTileFace>
          )}
        </div>
      ))}
    </div>
  )
}
