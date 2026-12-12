import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import type { Certification } from '../../content'

export function useCertificateViewer() {
  const dialog = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState<Certification | null>(null)

  const show = (c: Certification) => {
    setOpen(c)
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  const viewer = (
    <dialog
      ref={dialog}
      aria-label={open ? `Certificate: ${open.title}` : 'Certificate'}
      onClick={(e) => e.target === e.currentTarget && close()}
      onClose={() => setOpen(null)}
      className="cert-dialog m-auto max-h-[92dvh] w-[min(1100px,94vw)] overflow-visible bg-transparent p-0"
    >
      {open?.image && (
        <figure className="relative m-0">
          <img
            src={open.image}
            alt={`${open.kind ?? 'Certificate'} for ${open.title}`}
            className="block max-h-[85dvh] w-full rounded-xl object-contain shadow-2xl"
          />
          <figcaption className="mt-3 text-center text-[14px] text-white/85">{open.title}</figcaption>
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            autoFocus
            className="absolute right-2.5 top-2.5 grid h-9 w-9 place-items-center rounded-full bg-black/60 text-white backdrop-blur transition-colors hover:bg-black/80"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </figure>
      )}
    </dialog>
  )
  return { show, viewer }
}
