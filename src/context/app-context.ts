import { createContext } from 'react'
import type { AdminSession, ContactRequest, Testimonial, TestimonialInput, Vehicle } from '../types'

export interface AppContextValue {
  vehicles: Vehicle[]
  contacts: ContactRequest[]
  testimonials: Testimonial[]
  session: AdminSession | null
  loading: boolean
  error: string | null
  refresh: () => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  saveTestimonial: (input: TestimonialInput, id?: string) => void
  removeTestimonial: (id: string) => void
}

export const AppContext = createContext<AppContextValue | null>(null)
