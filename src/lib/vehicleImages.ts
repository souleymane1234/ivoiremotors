import type { Vehicle, VehicleImage, VehicleInput } from '../types'

type ImageLike = Pick<VehicleImage, 'url' | 'alt' | 'sort_order' | 'is_primary'>

export function primaryVehicleImage<T extends { is_primary: boolean }>(images: T[]): T | undefined {
  return images.find((image) => image.is_primary) ?? images[0]
}

export function orderedVehicleImages<T extends { is_primary: boolean; sort_order: number }>(images: T[]): T[] {
  return [...images].sort((a, b) => Number(b.is_primary) - Number(a.is_primary) || a.sort_order - b.sort_order)
}

export function normalizeVehicleImages(images: ImageLike[], brand: string, model: string): ImageLike[] {
  if (!images.length) return []
  const primary = primaryVehicleImage(images) ?? images[0]
  const ordered = [primary, ...images.filter((image) => image.url !== primary.url)]
  return ordered.map((image, index) => ({
    url: image.url,
    alt: image.alt || `${brand} ${model} — photo ${index + 1}`,
    sort_order: index,
    is_primary: index === 0,
  }))
}

export function withVehicleImages(
  input: VehicleInput,
  extraUrls: string[] = [],
  primaryUrl?: string | null,
): VehicleInput {
  const images = input.images.map((image) => ({ ...image, is_primary: primaryUrl ? false : image.is_primary }))
  if (primaryUrl) {
    images.unshift({
      url: primaryUrl,
      alt: `${input.brand} ${input.model} — photo principale`,
      sort_order: 0,
      is_primary: true,
    })
  }
  extraUrls.forEach((url, index) => {
    images.push({
      url,
      alt: `${input.brand} ${input.model} — photo ${images.length + index + 1}`,
      sort_order: images.length + index,
      is_primary: false,
    })
  })
  return {
    ...input,
    images: normalizeVehicleImages(images, input.brand, input.model),
  }
}

export function vehiclePrimaryImage(vehicle: Pick<Vehicle, 'images'>) {
  return primaryVehicleImage(orderedVehicleImages(vehicle.images))
}
