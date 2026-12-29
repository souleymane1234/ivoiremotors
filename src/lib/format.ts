export function formatPrice(amount: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(amount)} FCFA`
}

export function formatDailyPrice(amount: number): string {
  return `${formatPrice(amount)} / jour`
}

export function formatMileage(km: number): string {
  return `${new Intl.NumberFormat('fr-FR').format(km)} km`
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso))
}

export function slugify(...parts: Array<string | number>): string {
  return parts
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function vehicleTitle(brand: string, model: string): string {
  return `${brand} ${model}`
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}

export function parseOptionalNumber(value: string): number | null {
  if (!value.trim()) return null
  const parsed = Number(value.replace(/\s/g, ''))
  return Number.isFinite(parsed) ? parsed : null
}
