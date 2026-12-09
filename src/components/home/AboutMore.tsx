import { ChevronDown } from 'lucide-react'
import { about } from '../../content'
import PhotoStack from './PhotoStack'

const PANEL_ID = 'about-more'

/** The "More about me" button with an arrow that flips when open. */
export function AboutToggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={PANEL_ID}
      className="group mt-6 inline-flex items-center gap-2 rounded-full border border-rule bg-surface px-4 py-2 text-[14px] font-medium text-ink transition-colors hover:bg-chip"
    >
      {about.toggleLabel}
      <ChevronDown
        size={16}
        strokeWidth={2}
        aria-hidden="true"
        className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
      />
    </button>
  )
}

/** Photos + full story. Slides open/closed; hidden content can't be tabbed into. */
export function AboutPanel({ open }: { open: boolean }) {
  return (
    <div
      id={PANEL_ID}
      role="region"
      aria-label="About me"
      inert={!open}
      className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"
      style={{ gridTemplateRows: open ? '1fr' : '0fr', opacity: open ? 1 : 0 }}
    >
      <div className="min-h-0 overflow-hidden">
        <div className="grid items-center gap-8 pt-12 md:grid-cols-[9fr_11fr] md:gap-14">
          <PhotoStack photos={about.photos} />
          <div className="min-w-0">
            <h2 className="m-0 text-[22px] font-semibold tracking-tight text-ink">About me</h2>
            <div className="mt-4 flex max-w-[36rem] flex-col gap-4 text-[16px] leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => (
                <p key={i} className="m-0">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
