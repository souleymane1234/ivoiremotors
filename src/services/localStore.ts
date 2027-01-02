import { demoVehicleCatalog as demoVehicles } from '../data/demoVehicles'
import { DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASSWORD } from '../data/company'
import { slugify } from '../lib/format'
import { normalizeVehicleImages } from '../lib/vehicleImages'
import type {
  AdminSession,
  ContactInput,
  ContactRequest,
  ContactStatus,
  Vehicle,
  VehicleInput,
} from '../types'

const VEHICLES_KEY = 'ivoiremotors.vehicles.v5'
const CONTACTS_KEY = 'ivoiremotors.contacts'
const SESSION_KEY = 'ivoiremotors.admin.session'

function readJson<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson(key: string, value: unknown) {
  localStorage.setItem(key, JSON.stringify(value))
}

function ensureVehicles(): Vehicle[] {
  const existing = readJson<Vehicle[] | null>(VEHICLES_KEY, null)
  if (existing && existing.length > 0) return existing
  writeJson(VEHICLES_KEY, demoVehicles)
  return demoVehicles
}

function uniqueSlug(base: string, vehicles: Vehicle[], ignoreId?: string): string {
  let slug = base
  let index = 2
  while (vehicles.some((vehicle) => vehicle.slug === slug && vehicle.id !== ignoreId)) {
    slug = `${base}-${index}`
    index += 1
  }
  return slug
}

export const localStore = {
  listVehicles(): Vehicle[] {
    return ensureVehicles().slice().sort((a, b) => b.created_at.localeCompare(a.created_at))
  },

  getVehicleBySlug(slug: string): Vehicle | null {
    return ensureVehicles().find((vehicle) => vehicle.slug === slug) ?? null
  },

  getVehicleById(id: string): Vehicle | null {
    return ensureVehicles().find((vehicle) => vehicle.id === id) ?? null
  },

  createVehicle(input: VehicleInput): Vehicle {
    const vehicles = ensureVehicles()
    const id = crypto.randomUUID()
    const timestamp = new Date().toISOString()
    const vehicle: Vehicle = {
      ...input,
      id,
      slug: uniqueSlug(slugify(input.brand, input.model, input.year), vehicles),
      images: normalizeVehicleImages(input.images, input.brand, input.model).map((image) => ({
        ...image,
        id: crypto.randomUUID(),
        vehicle_id: id,
      })),
      created_at: timestamp,
      updated_at: timestamp,
    }
    writeJson(VEHICLES_KEY, [vehicle, ...vehicles])
    return vehicle
  },

  updateVehicle(id: string, input: VehicleInput): Vehicle {
    const vehicles = ensureVehicles()
    const current = vehicles.find((vehicle) => vehicle.id === id)
    if (!current) throw new Error('Véhicule introuvable.')

    const updated: Vehicle = {
      ...current,
      ...input,
      slug: uniqueSlug(slugify(input.brand, input.model, input.year), vehicles, id),
      images: normalizeVehicleImages(input.images, input.brand, input.model).map((image) => ({
        ...image,
        id: current.images.find((item) => item.url === image.url)?.id ?? crypto.randomUUID(),
        vehicle_id: id,
      })),
      updated_at: new Date().toISOString(),
    }

    writeJson(
      VEHICLES_KEY,
      vehicles.map((vehicle) => (vehicle.id === id ? updated : vehicle)),
    )
    return updated
  },

  deleteVehicle(id: string) {
    writeJson(
      VEHICLES_KEY,
      ensureVehicles().filter((vehicle) => vehicle.id !== id),
    )
  },

  listContacts(): ContactRequest[] {
    return readJson<ContactRequest[]>(CONTACTS_KEY, []).sort((a, b) =>
      b.created_at.localeCompare(a.created_at),
    )
  },

  createContact(input: ContactInput): ContactRequest {
    const request: ContactRequest = {
      id: crypto.randomUUID(),
      full_name: input.full_name,
      phone: input.phone,
      email: input.email?.trim() ? input.email.trim() : null,
      vehicle_id: input.vehicle_id ?? null,
      vehicle_label: input.vehicle_label ?? null,
      service: input.service ?? null,
      message: input.message,
      status: 'nouveau',
      created_at: new Date().toISOString(),
    }
    writeJson(CONTACTS_KEY, [request, ...this.listContacts()])
    return request
  },

  updateContactStatus(id: string, status: ContactStatus): ContactRequest {
    const contacts = this.listContacts()
    const current = contacts.find((contact) => contact.id === id)
    if (!current) throw new Error('Demande introuvable.')
    const updated = { ...current, status }
    writeJson(
      CONTACTS_KEY,
      contacts.map((contact) => (contact.id === id ? updated : contact)),
    )
    return updated
  },

  login(email: string, password: string): AdminSession {
    if (email.trim().toLowerCase() !== DEMO_ADMIN_EMAIL || password !== DEMO_ADMIN_PASSWORD) {
      throw new Error('Identifiants incorrects.')
    }
    const session = { email: DEMO_ADMIN_EMAIL, name: 'Administrateur' }
    writeJson(SESSION_KEY, session)
    return session
  },

  logout() {
    localStorage.removeItem(SESSION_KEY)
  },

  getSession(): AdminSession | null {
    return readJson<AdminSession | null>(SESSION_KEY, null)
  },
}
