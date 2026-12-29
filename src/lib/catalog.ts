import { parseOptionalNumber } from './format'
import { catalogPrice } from './offers'
import type { CatalogFilters, OfferType, Vehicle } from '../types'

export const emptyFilters: CatalogFilters = {
  query: '',
  brand: '',
  model: '',
  minPrice: '',
  maxPrice: '',
  year: '',
  maxMileage: '',
  fuel: '',
  transmission: '',
  body: '',
  sort: 'recent',
}

export function filtersFromSearchParams(params: URLSearchParams): CatalogFilters {
  return {
    query: params.get('q') ?? '',
    brand: params.get('marque') ?? '',
    model: params.get('modele') ?? '',
    minPrice: params.get('prixMin') ?? '',
    maxPrice: params.get('prixMax') ?? '',
    year: params.get('annee') ?? '',
    maxMileage: params.get('km') ?? '',
    fuel: params.get('carburant') ?? '',
    transmission: params.get('transmission') ?? '',
    body: params.get('categorie') ?? '',
    sort: (params.get('tri') as CatalogFilters['sort']) || 'recent',
  }
}

export function filtersToSearchParams(filters: CatalogFilters): URLSearchParams {
  const params = new URLSearchParams()
  if (filters.query) params.set('q', filters.query)
  if (filters.brand) params.set('marque', filters.brand)
  if (filters.model) params.set('modele', filters.model)
  if (filters.minPrice) params.set('prixMin', filters.minPrice)
  if (filters.maxPrice) params.set('prixMax', filters.maxPrice)
  if (filters.year) params.set('annee', filters.year)
  if (filters.maxMileage) params.set('km', filters.maxMileage)
  if (filters.fuel) params.set('carburant', filters.fuel)
  if (filters.transmission) params.set('transmission', filters.transmission)
  if (filters.body) params.set('categorie', filters.body)
  if (filters.sort !== 'recent') params.set('tri', filters.sort)
  return params
}

export function applyCatalogFilters(vehicles: Vehicle[], filters: CatalogFilters, offer: OfferType = 'sale'): Vehicle[] {
  const query = filters.query.trim().toLowerCase()
  const minPrice = parseOptionalNumber(filters.minPrice)
  const maxPrice = parseOptionalNumber(filters.maxPrice)
  const year = parseOptionalNumber(filters.year)
  const maxMileage = parseOptionalNumber(filters.maxMileage)

  const filtered = vehicles.filter((vehicle) => {
    const haystack = `${vehicle.brand} ${vehicle.model}`.toLowerCase()
    const price = catalogPrice(vehicle, offer)
    if (query && !haystack.includes(query)) return false
    if (filters.brand && vehicle.brand !== filters.brand) return false
    if (filters.model && vehicle.model !== filters.model) return false
    if (minPrice !== null && price < minPrice) return false
    if (maxPrice !== null && price > maxPrice) return false
    if (year !== null && vehicle.year !== year) return false
    if (maxMileage !== null && vehicle.mileage > maxMileage) return false
    if (filters.fuel && vehicle.fuel !== filters.fuel) return false
    if (filters.transmission && vehicle.transmission !== filters.transmission) return false
    if (filters.body && vehicle.body_type !== filters.body) return false
    return true
  })

  return filtered.sort((a, b) => {
    if (filters.sort === 'price_asc') return catalogPrice(a, offer) - catalogPrice(b, offer)
    if (filters.sort === 'price_desc') return catalogPrice(b, offer) - catalogPrice(a, offer)
    return b.created_at.localeCompare(a.created_at)
  })
}
