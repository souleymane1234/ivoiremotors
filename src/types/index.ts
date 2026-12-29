export type FuelType = 'Essence' | 'Diesel' | 'Hybride' | 'Électrique'
export type Transmission = 'Automatique' | 'Manuelle'
export type VehicleStatus = 'available' | 'sold'
export type RentStatus = 'available' | 'rented'
export type BodyType = 'SUV' | 'Berline' | 'Pick-up' | 'Citadine' | 'Break' | 'Coupé'
export type VehicleCondition = 'Excellent' | 'Très bon' | 'Bon'
export type ContactStatus = 'nouveau' | 'en_cours' | 'contacte' | 'cloture'
export type ContactService = 'vente' | 'location'
export type OfferType = 'sale' | 'rent'
export type SortOption = 'recent' | 'price_asc' | 'price_desc'

export interface VehicleImage {
  id: string
  vehicle_id: string
  url: string
  alt: string
  sort_order: number
  is_primary: boolean
}

export interface Vehicle {
  id: string
  slug: string
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  fuel: FuelType
  transmission: Transmission
  color: string
  body_type: BodyType
  doors: number
  seats: number
  condition: VehicleCondition
  status: VehicleStatus
  for_sale: boolean
  for_rent: boolean
  rental_daily_price: number | null
  rent_status: RentStatus
  featured: boolean
  description: string
  video_url: string | null
  equipment: string[]
  images: VehicleImage[]
  created_at: string
  updated_at: string
}

export interface VehicleInput {
  brand: string
  model: string
  year: number
  price: number
  mileage: number
  fuel: FuelType
  transmission: Transmission
  color: string
  body_type: BodyType
  doors: number
  seats: number
  condition: VehicleCondition
  status: VehicleStatus
  for_sale: boolean
  for_rent: boolean
  rental_daily_price: number | null
  rent_status: RentStatus
  featured: boolean
  description: string
  video_url: string | null
  equipment: string[]
  images: Array<Pick<VehicleImage, 'url' | 'alt' | 'sort_order' | 'is_primary'>>
}

export interface ContactRequest {
  id: string
  full_name: string
  phone: string
  email: string | null
  vehicle_id: string | null
  vehicle_label: string | null
  service: ContactService | null
  message: string
  status: ContactStatus
  created_at: string
}

export interface ContactInput {
  full_name: string
  phone: string
  email?: string
  vehicle_id?: string
  vehicle_label?: string
  service?: ContactService
  message: string
}

export interface CatalogFilters {
  query: string
  brand: string
  model: string
  minPrice: string
  maxPrice: string
  year: string
  maxMileage: string
  fuel: string
  transmission: string
  body: string
  sort: SortOption
}

export interface Testimonial {
  id: string
  author: string
  city: string
  quote: string
  published: boolean
}

export interface TestimonialInput {
  author: string
  city: string
  quote: string
  published: boolean
}

export interface AdminSession {
  email: string
  name: string
}
