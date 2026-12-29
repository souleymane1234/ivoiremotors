const MAX_WIDTH = 1600
const QUALITY = 0.82

export async function compressImage(file: File): Promise<string> {
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, MAX_WIDTH / bitmap.width)
  const width = Math.round(bitmap.width * scale)
  const height = Math.round(bitmap.height * scale)

  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const context = canvas.getContext('2d')
  if (!context) {
    throw new Error('Impossible de traiter l’image.')
  }
  context.drawImage(bitmap, 0, 0, width, height)
  bitmap.close()

  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (result) => {
        if (result) resolve(result)
        else reject(new Error('Compression de l’image impossible.'))
      },
      'image/jpeg',
      QUALITY,
    )
  })

  return blobToDataUrl(blob)
}

export async function compressImageToBlob(file: File): Promise<Blob> {
  const dataUrl = await compressImage(file)
  const response = await fetch(dataUrl)
  return response.blob()
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Lecture de l’image impossible.'))
    reader.readAsDataURL(blob)
  })
}

export function optimizedImageUrl(url: string, width = 1200): string {
  if (!url.includes('images.unsplash.com')) return url
  const parsed = new URL(url)
  parsed.searchParams.set('auto', 'format')
  parsed.searchParams.set('fit', 'crop')
  parsed.searchParams.set('w', String(width))
  parsed.searchParams.set('q', '80')
  return parsed.toString()
}
