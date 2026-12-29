import { company } from '../data/company'
import { formatPrice } from './format'

export function whatsappUrl(message: string): string {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`
}

export function vehicleInquiryMessage(brand: string, model: string, price: number): string {
  return `Bonjour, je suis intéressé par votre ${brand} ${model} affiché à ${formatPrice(price)}. Je souhaiterais avoir plus d'informations.`
}

export function rentalInquiryMessage(brand: string, model: string, dailyPrice: number): string {
  return `Bonjour, je souhaite louer votre ${brand} ${model} à ${formatPrice(dailyPrice)} / jour. Pouvez-vous me confirmer les disponibilités ?`
}

export function generalInquiryMessage(): string {
  return 'Bonjour, je souhaite être accompagné pour un achat ou une location de véhicule chez Ivoire Motors.'
}

export function telUrl(): string {
  return `tel:${company.phone}`
}
