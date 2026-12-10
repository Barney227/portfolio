import type { CSSProperties } from 'react'
import claude from '../../assets/ai/claude.svg'
import claudeCode from '../../assets/ai/claudecode.svg'
import gemini from '../../assets/ai/gemini.svg'
import codex from '../../assets/ai/codex.svg'
import openai from '../../assets/ai/openai.svg'

/**
 * AI tools I build with, shown under "More about me" on the home page.
 * Logos: @lobehub/icons (MIT), drawn as masks so they take the text colour and
 * switch to the brand colour on hover. T3 Chat has no published icon, so it's a text mark.
 * To add one: drop a single-colour SVG in src/assets/ai/ and add an entry here.
 */
const tools: { name: string; logo?: string; mark?: string; hover?: string }[] = [
  { name: 'Claude', logo: claude, hover: '#D97757' },
  { name: 'Claude Code', logo: claudeCode, hover: '#D97757' },
  { name: 'Gemini', logo: gemini, hover: '#3186FF' },
  { name: 'Codex', logo: codex },
  { name: 'ChatGPT', logo: openai },
  { name: 'T3 Chat', mark: 'T3' },
]

export default function AiTools({ style }: { style?: CSSProperties }) {
  return (
    <div className="rise mt-6" style={style}>
      <p className="m-0 font-mono text-[12px] lowercase tracking-wide text-muted">ai tools i build with</p>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
        {tools.map((t) => (
          <li key={t.name}>
            <span
              className="ai-tool glass relative grid h-11 w-11 place-items-center rounded-full text-muted"
              style={t.hover ? ({ '--brand': t.hover } as CSSProperties) : undefined}
              role="img"
              aria-label={t.name}
            >
              {t.logo ? (
                <span
                  aria-hidden="true"
                  className="block h-[20px] w-[20px] bg-current"
                  style={{ WebkitMask: `url("${t.logo}") center / contain no-repeat`, mask: `url("${t.logo}") center / contain no-repeat` }}
                />
              ) : (
                <span aria-hidden="true" className="text-[13.5px] font-semibold tracking-tight">
                  {t.mark}
                </span>
              )}
              <span aria-hidden="true" className="ai-tip">{t.name}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
