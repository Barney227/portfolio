/**
 * ICON REGISTRY — every icon name used in src/content.ts lives here.
 * Tech logos come from simple-icons (CC0); line icons come from lucide-react.
 * To add one: import it below and add a name → icon entry.
 */
import {
  AppWindow,
  Braces,
  BrainCircuit,
  Briefcase,
  Code,
  Database,
  DatabaseSearch,
  Globe,
  GraduationCap,
  Layers,
  LifeBuoy,
  LayoutGrid,
  Lightbulb,
  List,
  MessageSquare,
  Monitor,
  Palette,
  MousePointer2,
  Rocket,
  ShieldCheck,
  Smartphone,
  Sparkle,
  Trophy,
  Video,
  Workflow,
  type LucideIcon,
} from 'lucide-react'
import {
  siAnthropic,
  siClaude,
  siCss,
  siDjango,
  siDotnet,
  siExpress,
  siFastapi,
  siGit,
  siGithub,
  siGithubcopilot,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLangchain,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRedux,
  siTailwindcss,
  siTypescript,
  siVercel,
  siVite,
  siVuedotjs,
  siXampp,
  type SimpleIcon,
} from 'simple-icons'

const lines = {
  code: Code,
  monitor: Monitor,
  smartphone: Smartphone,
  sparkle: Sparkle,
  rocket: Rocket,
  lightbulb: Lightbulb,
  message: MessageSquare,
  layers: Layers,
  list: List,
  'database-search': DatabaseSearch,
  workflow: Workflow,
  braces: Braces,
  grid: LayoutGrid,
  database: Database,
  pointer: MousePointer2,
  brain: BrainCircuit, // stand-in for OpenAI (its logo is not in simple-icons)
  graduation: GraduationCap,
  trophy: Trophy,
  briefcase: Briefcase,
  globe: Globe,
  'app-window': AppWindow,
  lifebuoy: LifeBuoy,
  palette: Palette,
  shield: ShieldCheck,
  video: Video,
} satisfies Record<string, LucideIcon>

const brands = {
  html5: siHtml5,
  css: siCss,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  vue: siVuedotjs,
  tailwind: siTailwindcss,
  redux: siRedux,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  django: siDjango,
  fastapi: siFastapi,
  java: siOpenjdk,
  php: siPhp,
  postgresql: siPostgresql,
  mysql: siMysql,
  mongodb: siMongodb,
  redis: siRedis,
  copilot: siGithubcopilot,
  anthropic: siAnthropic,
  claude: siClaude,
  langchain: siLangchain,
  vercel: siVercel,
  vite: siVite,
  git: siGit,
  github: siGithub,
  gemini: siGooglegemini,
  dotnet: siDotnet,
  xampp: siXampp,
} satisfies Record<string, SimpleIcon>

export type IconName = keyof typeof lines | keyof typeof brands

/** Very dark brand colours (e.g. Next.js black) would vanish in dark mode, so they use the text colour instead. */
function readableHex(hex: string) {
  const n = parseInt(hex, 16)
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255
  return lum < 0.22 ? 'currentColor' : `#${hex}`
}

/**
 * Renders a named icon. `color` shows tech logos in their brand colour;
 * otherwise everything uses the current text colour (monochrome).
 */
export function Icon({ name, size = 16, color = false }: { name: IconName; size?: number; color?: boolean }) {
  if (name in brands) {
    const icon = brands[name as keyof typeof brands]
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        aria-hidden="true"
        focusable="false"
        fill={color ? readableHex(icon.hex) : 'currentColor'}
      >
        <path d={icon.path} />
      </svg>
    )
  }
  const Line = lines[name as keyof typeof lines]
  return <Line size={size} strokeWidth={1.75} aria-hidden="true" />
}
