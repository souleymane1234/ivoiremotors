import { parseVideoUrl } from '../../lib/video'

export function VehicleVideo({ url, title, compact = false }: { url: string; title: string; compact?: boolean }) {
  const video = parseVideoUrl(url)
  if (!video) return null

  return (
    <section className={compact ? '' : 'mt-8 md:mt-14'}>
      {compact ? null : (
        <>
          <h2 className="font-display text-2xl md:text-4xl">Vidéo</h2>
          <p className="mt-2 text-sm text-muted">Présentation du modèle, lorsqu’une vidéo est disponible.</p>
        </>
      )}
      <div className={`${compact ? '' : 'mt-5'} overflow-hidden bg-charcoal`}>
        {video.kind === 'file' ? (
          <video className="aspect-video w-full bg-black" controls playsInline preload="metadata" src={video.src}>
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        ) : (
          <iframe
            className="aspect-video w-full"
            src={video.src}
            title={`Vidéo ${title}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        )}
      </div>
    </section>
  )
}
