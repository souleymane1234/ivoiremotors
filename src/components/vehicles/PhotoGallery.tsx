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
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
      if (event.key === 'ArrowRight') setIndex((value) => (value + 1) % images.length)
      if (event.key === 'ArrowLeft') setIndex((value) => (value - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, images.length])

  if (!current) {
    return <div className="flex aspect-[16/10] items-center justify-center bg-white text-muted">Aucune photo</div>
  }

  function go(delta: number) {
    setIndex((value) => (value + delta + images.length) % images.length)
  }

  return (
    <div>
      <button type="button" className="relative block aspect-[16/10] w-full overflow-hidden bg-charcoal" onClick={() => setOpen(true)} aria-label="Agrandir la photo">
        <img src={optimizedImageUrl(current.url, 1600)} alt={current.alt || title} className="h-full w-full object-cover" />
        {images.length > 1 ? (
          <span className="absolute right-3 bottom-3 bg-ink/80 px-3 py-1 text-xs tracking-[0.14em] text-ivory uppercase">
            {index + 1} / {images.length}
          </span>
        ) : null}
      </button>
      {images.length > 1 ? (
        <div className="mt-3 flex items-center gap-2">
          <button type="button" className="border border-black/10 bg-white p-2" onClick={() => go(-1)} aria-label="Photo précédente">
            <ChevronLeft size={18} />
          </button>
          <div className="flex flex-1 gap-2 overflow-x-auto">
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
          <button type="button" className="border border-black/10 bg-white p-2" onClick={() => go(1)} aria-label="Photo suivante">
            <ChevronRight size={18} />
          </button>
        </div>
      ) : null}
      {open ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/95 p-4">
          <button type="button" className="absolute top-4 right-4 border border-white/20 p-2 text-white" onClick={() => setOpen(false)} aria-label="Fermer">
            <X size={20} />
          </button>
          {images.length > 1 ? (
            <>
              <button type="button" className="absolute left-4 border border-white/20 p-2 text-white" onClick={() => go(-1)} aria-label="Photo précédente"><ChevronLeft size={22} /></button>
              <button type="button" className="absolute right-4 border border-white/20 p-2 text-white" onClick={() => go(1)} aria-label="Photo suivante"><ChevronRight size={22} /></button>
            </>
          ) : null}
          <img src={optimizedImageUrl(current.url, 2000)} alt={current.alt || title} className="max-h-[88svh] max-w-full object-contain" />
        </div>
      ) : null}
    </div>
  )
}
