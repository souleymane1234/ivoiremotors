import { defaultTestimonials } from '../data/content'
import type { Testimonial, TestimonialInput } from '../types'

const KEY = 'ivoiremotors.testimonials.v1'

function read(): Testimonial[] {
  const raw = localStorage.getItem(KEY)
  if (!raw) {
    localStorage.setItem(KEY, JSON.stringify(defaultTestimonials))
    return defaultTestimonials
  }
  try {
    const parsed = JSON.parse(raw) as Testimonial[]
    return Array.isArray(parsed) ? parsed : defaultTestimonials
  } catch {
    return defaultTestimonials
  }
}

function write(items: Testimonial[]) {
  localStorage.setItem(KEY, JSON.stringify(items))
}

export const testimonialStore = {
  list(): Testimonial[] {
    return read()
  },

  create(input: TestimonialInput): Testimonial {
    const item: Testimonial = { ...input, id: crypto.randomUUID() }
    write([item, ...read()])
    return item
  },

  update(id: string, input: TestimonialInput): Testimonial {
    const items = read()
    const current = items.find((item) => item.id === id)
    if (!current) throw new Error('Témoignage introuvable.')
    const updated = { ...current, ...input }
    write(items.map((item) => (item.id === id ? updated : item)))
    return updated
  },

  remove(id: string) {
    write(read().filter((item) => item.id !== id))
  },
}
