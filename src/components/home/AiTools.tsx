import type { CSSProperties, MouseEvent } from 'react'
import claude from '../../assets/ai/claude.svg'
import claudeCode from '../../assets/ai/claudecode.svg'
import gemini from '../../assets/ai/gemini.svg'

/**
 * AI tools I build with, shown under "More about me" on the home page.
 * Each one links to the tool's site (new tab). On hover the logo lifts, takes its
 * brand colour and shows its name; on click it squishes, bounces back and sends out
 * a ring (see "AI tools row" in index.css).
 * Logos: @lobehub/icons (MIT), drawn as masks so they take the text colour.
 * T3 Chat has no published icon, so it's a text mark.
 * To add one: drop a single-colour SVG in src/assets/ai/ and add an entry here.
 */
const tools: { name: string; url: string; logo?: string; mark?: string; hover?: string }[] = [
  { name: 'Claude', url: 'https://claude.ai', logo: claude, hover: '#D97757' },
  { name: 'Claude Code', url: 'https://www.anthropic.com/claude-code', logo: claudeCode, hover: '#D97757' },
  { name: 'Gemini', url: 'https://gemini.google.com', logo: gemini, hover: '#3186FF' },
  { name: 'T3 Chat', url: 'https://t3.chat', mark: 'T3' },
]

/** Restarts the click animation (remove the class, force a reflow, add it back). */
function pop(e: MouseEvent<HTMLAnchorElement>) {
  const el = e.currentTarget
  el.classList.remove('is-popping')
  void el.offsetWidth
  el.classList.add('is-popping')
  window.clearTimeout(Number(el.dataset.popTimer))
  el.dataset.popTimer = String(window.setTimeout(() => el.classList.remove('is-popping'), 700))
}

export default function AiTools({ style }: { style?: CSSProperties }) {
  return (
    <div className="rise mt-6" style={style}>
      <p className="m-0 font-mono text-[12px] lowercase tracking-wide text-muted">ai tools i build with</p>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
        {tools.map((t) => (
          <li key={t.name}>
            <a
              href={t.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={pop}
              className="ai-tool glass relative grid h-11 w-11 place-items-center rounded-full text-muted"
              style={t.hover ? ({ '--brand': t.hover } as CSSProperties) : undefined}
              aria-label={`${t.name} (opens in a new tab)`}
            >
              {t.logo ? (
                <span
                  aria-hidden="true"
                  className="ai-logo block h-[20px] w-[20px] bg-current"
                  style={{ WebkitMask: `url("${t.logo}") center / contain no-repeat`, mask: `url("${t.logo}") center / contain no-repeat` }}
                />
              ) : (
                <span aria-hidden="true" className="ai-logo text-[13.5px] font-semibold tracking-tight">
                  {t.mark}
                </span>
              )}
              <span aria-hidden="true" className="ai-tip">{t.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
