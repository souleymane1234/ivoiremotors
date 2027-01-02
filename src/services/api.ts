import { compressImage, compressImageToBlob } from '../lib/images'
import { withVehicleImages } from '../lib/vehicleImages'
import type {
  AdminSession,
  ContactInput,
  ContactRequest,
  ContactStatus,
  Vehicle,
  VehicleInput,
} from '../types'
import { localStore } from './localStore'

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''
const TOKEN_KEY = 'im_admin_token'
const SESSION_KEY = 'im_admin_session'
const REQUEST_TIMEOUT_MS = 4000
const FALLBACK_KEY = 'im_api_fallback'

export const isApiConfigured = Boolean(API_URL)

let localFallback = !isApiConfigured || sessionStorage.getItem(FALLBACK_KEY) === '1'

function enableLocalFallback() {
  localFallback = true
  sessionStorage.setItem(FALLBACK_KEY, '1')
}

function disableLocalFallback() {
  localFallback = false
  sessionStorage.removeItem(FALLBACK_KEY)
}

function getToken() {
  return localStorage.getItem(TOKEN_KEY)
}

function saveSession(session: AdminSession, token: string) {
  localStorage.setItem(TOKEN_KEY, token)
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
}

function clearSession() {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(SESSION_KEY)
}

function shouldUseLocalData() {
  return !isApiConfigured || localFallback
}

async function request<T>(path: string, options: RequestInit & { timeoutMs?: number } = {}): Promise<T> {
  const { timeoutMs = REQUEST_TIMEOUT_MS, ...fetchOptions } = options
  const headers = new Headers(fetchOptions.headers)
  const token = getToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  if (fetchOptions.body && !(fetchOptions.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  const controller = new AbortController()
  const timer = window.setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(`${API_URL}${path}`, { ...fetchOptions, headers, signal: controller.signal })
    const data = await response.json().catch(() => null)

    if (!response.ok) {
      const message = Array.isArray(data?.message) ? data.message.join(', ') : data?.message
      const error = new Error(typeof message === 'string' ? message : 'Erreur serveur.')
      ;(error as Error & { status?: number }).status = response.status
      throw error
    }

    return data as T
  } finally {
    window.clearTimeout(timer)
  }
}

function isAuthFailure(error: unknown) {
  const status = typeof error === 'object' && error && 'status' in error ? Number((error as { status?: number }).status) : 0
  const message = error instanceof Error ? error.message : ''
  return status === 401 || /identifiants incorrects/i.test(message)
}

function isClientFailure(error: unknown) {
  const status = typeof error === 'object' && error && 'status' in error ? Number((error as { status?: number }).status) : 0
  return status >= 400 && status < 500
}

async function fromApiOrLocal<T>(apiCall: () => Promise<T>, localCall: () => T | Promise<T>): Promise<T> {
  if (!isApiConfigured) return localCall()
  try {
    const result = await apiCall()
    disableLocalFallback()
    return result
  } catch (error) {
    if (isClientFailure(error)) throw error
    enableLocalFallback()
    return localCall()
  }
}

// L’API refuse plus de 12 fichiers par requête (FilesInterceptor).
const UPLOAD_BATCH_SIZE = 6

async function uploadFiles(files: File[]): Promise<string[]> {
  const urls: string[] = []
  for (let start = 0; start < files.length; start += UPLOAD_BATCH_SIZE) {
    const form = new FormData()
    for (const file of files.slice(start, start + UPLOAD_BATCH_SIZE)) {
      const blob = await compressImageToBlob(file)
      form.append('files', blob, `${crypto.randomUUID()}.jpg`)
    }
    const result = await request<{ urls: string[] }>('/admin/uploads', {
      method: 'POST',
      body: form,
      timeoutMs: 60000,
    })
    urls.push(...result.urls)
  }
  return urls
}

async function uploadVideo(file: File): Promise<string> {
  const form = new FormData()
  form.append('file', file)
  const result = await request<{ url: string }>('/admin/uploads/video', {
    method: 'POST',
    body: form,
    timeoutMs: 60000,
  })
  return result.url
}

async function localVehicleWithFiles(
  input: VehicleInput,
  files: File[],
  primaryFile: File | null | undefined,
  save: (payload: VehicleInput) => Vehicle,
) {
  const extra = files.length ? await Promise.all(files.map(compressImage)) : []
  const primaryUrl = primaryFile ? await compressImage(primaryFile) : null
  return save(withVehicleImages(input, extra, primaryUrl))
}

export const api = {
  usingSupabase: false,
  usingApi: isApiConfigured,
  get usingLocalFallback() {
    return shouldUseLocalData()
  },

  async listVehicles(): Promise<Vehicle[]> {
    return fromApiOrLocal(() => request<Vehicle[]>('/vehicles'), () => localStore.listVehicles())
  },

  async getVehicleBySlug(slug: string): Promise<Vehicle | null> {
    return fromApiOrLocal(
      async () => {
        try {
          return await request<Vehicle>(`/vehicles/slug/${encodeURIComponent(slug)}`)
        } catch (error) {
          if (isClientFailure(error)) return null
          throw error
        }
      },
      () => localStore.getVehicleBySlug(slug),
    )
  },

  async getVehicleById(id: string): Promise<Vehicle | null> {
    return fromApiOrLocal(
      async () => {
        try {
          return await request<Vehicle>(`/vehicles/id/${encodeURIComponent(id)}`)
        } catch (error) {
          if (isClientFailure(error)) return null
          throw error
        }
      },
      () => localStore.getVehicleById(id),
    )
  },

  async uploadVideo(file: File): Promise<string> {
    if (!isApiConfigured || shouldUseLocalData()) {
      throw new Error('L’envoi d’une vidéo nécessite l’API. Collez plutôt un lien YouTube, Vimeo ou MP4.')
    }
    return uploadVideo(file)
  },

  async createVehicle(input: VehicleInput, files: File[] = [], primaryFile?: File | null): Promise<Vehicle> {
    return fromApiOrLocal(
      async () => {
        const [primaryUrl] = primaryFile ? await uploadFiles([primaryFile]) : []
        const uploaded = await uploadFiles(files)
        return request<Vehicle>('/admin/vehicles', {
          method: 'POST',
          body: JSON.stringify(withVehicleImages(input, uploaded, primaryUrl)),
        })
      },
      () => localVehicleWithFiles(input, files, primaryFile, (payload) => localStore.createVehicle(payload)),
    )
  },

  async updateVehicle(id: string, input: VehicleInput, files: File[] = [], primaryFile?: File | null): Promise<Vehicle> {
    return fromApiOrLocal(
      async () => {
        const [primaryUrl] = primaryFile ? await uploadFiles([primaryFile]) : []
        const uploaded = await uploadFiles(files)
        return request<Vehicle>(`/admin/vehicles/${id}`, {
          method: 'PATCH',
          body: JSON.stringify(withVehicleImages(input, uploaded, primaryUrl)),
        })
      },
      () => localVehicleWithFiles(input, files, primaryFile, (payload) => localStore.updateVehicle(id, payload)),
    )
  },

  async deleteVehicle(id: string): Promise<void> {
    return fromApiOrLocal(
      async () => {
        await request(`/admin/vehicles/${id}`, { method: 'DELETE' })
      },
      () => {
        localStore.deleteVehicle(id)
      },
    )
  },

  async listContacts(): Promise<ContactRequest[]> {
    return fromApiOrLocal(() => request<ContactRequest[]>('/admin/contacts'), () => localStore.listContacts())
  },

  async createContact(input: ContactInput): Promise<ContactRequest> {
    return fromApiOrLocal(
      () =>
        request<ContactRequest>('/contacts', {
          method: 'POST',
          body: JSON.stringify(input),
        }),
      () => localStore.createContact(input),
    )
  },

  async updateContactStatus(id: string, status: ContactStatus): Promise<void> {
    return fromApiOrLocal(
      async () => {
        await request(`/admin/contacts/${id}`, {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        })
      },
      () => {
        localStore.updateContactStatus(id, status)
      },
    )
  },

  async login(email: string, password: string): Promise<AdminSession> {
    if (!isApiConfigured) return localStore.login(email, password)
    try {
      const result = await request<AdminSession & { token: string }>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })
      const session = { email: result.email, name: result.name }
      saveSession(session, result.token)
      disableLocalFallback()
      return session
    } catch (error) {
      if (isAuthFailure(error) || isClientFailure(error)) throw error
      enableLocalFallback()
      return localStore.login(email, password)
    }
  },

  async logout(): Promise<void> {
    if (shouldUseLocalData()) {
      localStore.logout()
      clearSession()
      return
    }
    clearSession()
  },

  async getSession(): Promise<AdminSession | null> {
    if (!isApiConfigured) return localStore.getSession()
    if (!getToken()) {
      if (shouldUseLocalData()) return localStore.getSession()
      return null
    }
    try {
      const session = await request<AdminSession>('/auth/me')
      disableLocalFallback()
      return session
    } catch (error) {
      if (isClientFailure(error)) {
        clearSession()
        return null
      }
      enableLocalFallback()
      return localStore.getSession()
    }
  },
}
