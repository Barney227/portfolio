import { portrait } from '../../portrait.config'

/** Profile photo with its background cut out, so it sits directly on the page. */
export default function Portrait() {
  const maskStyle = portrait.mask
    ? {
        WebkitMaskImage: `url("${portrait.mask}")`,
        maskImage: `url("${portrait.mask}")`,
        WebkitMaskSize: '100% 100%',
        maskSize: '100% 100%',
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
      }
    : undefined

  return (
    <img
      src={portrait.src}
      alt={portrait.alt}
      width={portrait.width}
      height={portrait.height}
      decoding="async"
      fetchPriority="high"
      className="mx-auto block h-auto w-full max-w-[320px] md:max-w-none"
      style={maskStyle}
    />
  )
}
