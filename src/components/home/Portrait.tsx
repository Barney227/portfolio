import { portrait } from '../../portrait.config'

/** Profile photo, shown as-is in a rounded frame. */
export default function Portrait() {
  return (
    <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-2xl border border-rule bg-white md:max-w-none">
      <img
        src={portrait.src}
        alt={portrait.alt}
        width={portrait.width}
        height={portrait.height}
        decoding="async"
        fetchPriority="high"
        className="block h-auto w-full"
      />
    </div>
  )
}
