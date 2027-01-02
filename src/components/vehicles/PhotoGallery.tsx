import { useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { optimizedImageUrl } from '../../lib/images'
import type { VehicleImage } from '../../types'

export function PhotoGallery({ images, title }: { images: VehicleImage[]; title: string }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const current = images[index]

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % images.length)
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [open, images.length])

  if (!current) {
    return <div className="flex aspect-[16/10] items-center justify-center bg-white text-muted">Aucune photo</div>
  }

  function go(delta: number) {
    setIndex((value) => (value + delta + images.length) % images.length)
  }

  return (
    <div className="min-w-0 max-w-full">
      <button type="button" className="relative block aspect-[16/10] w-full min-w-0 overflow-hidden bg-charcoal" onClick={() => setOpen(true)} aria-label="Agrandir la photo">
        <img src={optimizedImageUrl(current.url, 1600)} alt={current.alt || title} className="h-full w-full object-cover" />
        {images.length > 1 ? (
          <span className="absolute right-3 bottom-3 bg-ink/80 px-3 py-1 text-xs tracking-[0.14em] text-ivory uppercase">
            {index + 1} / {images.length}
          </span>
        ) : null}
      </button>
      {images.length > 1 ? (
        <div className="mt-3 flex min-w-0 items-center gap-2">
          <button type="button" className="hidden h-11 w-11 shrink-0 items-center justify-center border border-black/10 bg-white sm:inline-flex" onClick={() => go(-1)} aria-label="Photo précédente">
            <ChevronLeft size={18} />
          </button>
          <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
            {images.map((image, imageIndex) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setIndex(imageIndex)}
                className={`h-16 w-24 shrink-0 overflow-hidden border-2 ${imageIndex === index ? 'border-gold' : 'border-transparent'}`}
                aria-label={`Voir la photo ${imageIndex + 1}`}
              >
                <img src={optimizedImageUrl(image.url, 300)} alt={image.alt || title} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
          <button type="button" className="hidden h-11 w-11 shrink-0 items-center justify-center border border-black/10 bg-white sm:inline-flex" onClick={() => go(1)} aria-label="Photo suivante">
            <ChevronRight size={18} />
          </button>
        </div>
      ) : null}
      {open ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 px-3 pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(5.5rem+env(safe-area-inset-bottom))]">
          <button type="button" className="absolute top-[calc(0.75rem+env(safe-area-inset-top))] right-3 inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white" onClick={() => setOpen(false)} aria-label="Fermer">
            <X size={20} />
          </button>
          {images.length > 1 ? (
            <div className="absolute inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] flex items-center justify-center gap-3">
              <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white" onClick={() => go(-1)} aria-label="Photo précédente"><ChevronLeft size={22} /></button>
              <span className="min-w-16 text-center text-sm text-ivory">{index + 1} / {images.length}</span>
              <button type="button" className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-white" onClick={() => go(1)} aria-label="Photo suivante"><ChevronRight size={22} /></button>
            </div>
          ) : null}
          <img src={optimizedImageUrl(current.url, 2000)} alt={current.alt || title} className="max-h-full max-w-full object-contain" />
        </div>
      ) : null}
    </div>
  )
}
