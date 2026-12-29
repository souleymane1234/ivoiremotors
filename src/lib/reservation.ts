import { formatDailyPrice, formatPrice } from './format'
import type { ContactRequest } from '../types'

export const RESERVATION_PREFIX = 'Demande de réservation'

export function rentalDays(start: string, end: string): number | null {
  if (!start || !end) return null
  const from = new Date(`${start}T00:00:00`)
  const to = new Date(`${end}T00:00:00`)
  if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || to < from) return null
  const days = Math.round((to.getTime() - from.getTime()) / 86_400_000)
  return Math.max(1, days)
}

export function rentalEstimate(dailyPrice: number, start: string, end: string): number | null {
  const days = rentalDays(start, end)
  if (days === null || dailyPrice <= 0) return null
  return days * dailyPrice
}

export function buildReservationMessage(input: {
  start: string
  end: string
  days: number
  estimate: number
  dailyPrice: number
  note: string
}): string {
  const lines = [
    `${RESERVATION_PREFIX} — en attente de confirmation par Ivoire Motors.`,
    `Début : ${input.start}`,
    `Fin : ${input.end}`,
    `Durée : ${input.days} jour${input.days > 1 ? 's' : ''}`,
    `Tarif : ${formatDailyPrice(input.dailyPrice)}`,
    `Estimation : ${formatPrice(input.estimate)}`,
    'Aucun paiement n’a été effectué en ligne.',
  ]
  if (input.note.trim()) lines.push('', input.note.trim())
  return lines.join('\n')
}

export function isReservationRequest(contact: ContactRequest) {
  return contact.service === 'location' && contact.message.startsWith(RESERVATION_PREFIX)
}
