import { resolveMediaUrl } from './images'

export type ParsedVideo =
  | { kind: 'youtube'; src: string }
  | { kind: 'vimeo'; src: string }
  | { kind: 'file'; src: string }

function youtubeId(url: URL): string | null {
  if (url.hostname === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0] ?? null
  if (!url.hostname.includes('youtube.com') && !url.hostname.includes('youtube-nocookie.com')) return null
  if (url.pathname.startsWith('/embed/')) return url.pathname.split('/')[2] ?? null
  if (url.pathname.startsWith('/shorts/')) return url.pathname.split('/')[2] ?? null
  return url.searchParams.get('v')
}

function vimeoId(url: URL): string | null {
  if (!url.hostname.includes('vimeo.com')) return null
  const parts = url.pathname.split('/').filter(Boolean)
  const id = parts.find((part) => /^\d+$/.test(part))
  return id ?? null
}

export function parseVideoUrl(value: string | null | undefined): ParsedVideo | null {
  const raw = value?.trim() ? resolveMediaUrl(value.trim()) : ''
  if (!raw) return null

  if (raw.startsWith('/') || raw.startsWith('blob:') || raw.startsWith('data:video/')) {
    return { kind: 'file', src: raw }
  }

  try {
    const url = new URL(raw)
    const yt = youtubeId(url)
    if (yt) return { kind: 'youtube', src: `https://www.youtube-nocookie.com/embed/${yt}` }
    const vimeo = vimeoId(url)
    if (vimeo) return { kind: 'vimeo', src: `https://player.vimeo.com/video/${vimeo}` }
    if (/\.(mp4|webm|ogg|mov)(\?|$)/i.test(url.pathname) || url.pathname.includes('/uploads/')) {
      return { kind: 'file', src: raw }
    }
    return { kind: 'file', src: raw }
  } catch {
    return null
  }
}
