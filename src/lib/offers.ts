import type { OfferType, Vehicle, VehicleInput } from '../types'

export function isListedForSale(vehicle: Vehicle) {
  return vehicle.for_sale
}

export function isListedForRent(vehicle: Vehicle) {
  return vehicle.for_rent
}

export function isAvailableForSale(vehicle: Vehicle) {
  return vehicle.for_sale && vehicle.status === 'available'
}

export function isAvailableForRent(vehicle: Vehicle) {
  return vehicle.for_rent && vehicle.rent_status === 'available'
}

export function vehiclesForOffer(vehicles: Vehicle[], offer: OfferType) {
  return vehicles.filter((vehicle) => (offer === 'sale' ? vehicle.for_sale : vehicle.for_rent))
}

export function catalogPrice(vehicle: Vehicle, offer: OfferType) {
  if (offer === 'rent') return vehicle.rental_daily_price ?? 0
  return vehicle.price
}

export function offerFromSearch(value: string | null, vehicle?: Vehicle | null): OfferType {
  if (value === 'location' || value === 'rent') return 'rent'
  if (value === 'vente' || value === 'sale') return 'sale'
  if (vehicle && vehicle.for_rent && !vehicle.for_sale) return 'rent'
  return 'sale'
}

export function vehicleDetailPath(vehicle: Vehicle, offer: OfferType) {
  return `/vehicules/${vehicle.slug}?offre=${offer === 'rent' ? 'location' : 'vente'}`
}

export function vehicleToInput(vehicle: Vehicle): VehicleInput {
  return {
    brand: vehicle.brand,
    model: vehicle.model,
    year: vehicle.year,
    price: vehicle.price,
    mileage: vehicle.mileage,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    color: vehicle.color,
    body_type: vehicle.body_type,
    doors: vehicle.doors,
    seats: vehicle.seats,
    condition: vehicle.condition,
    status: vehicle.status,
    for_sale: vehicle.for_sale,
    for_rent: vehicle.for_rent,
    rental_daily_price: vehicle.rental_daily_price,
    rent_status: vehicle.rent_status,
    featured: vehicle.featured,
    description: vehicle.description,
    video_url: vehicle.video_url,
    equipment: vehicle.equipment,
    images: vehicle.images,
  }
}
