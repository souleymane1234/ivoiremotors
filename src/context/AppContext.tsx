import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { api } from '../services/api'
import { testimonialStore } from '../services/testimonialStore'
import type { AdminSession, ContactRequest, Testimonial, TestimonialInput, Vehicle } from '../types'
import { AppContext } from './app-context'

export function AppProvider({ children }: { children: ReactNode }) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([])
  const [contacts, setContacts] = useState<ContactRequest[]>([])
  const [session, setSession] = useState<AdminSession | null>(null)
  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => testimonialStore.list())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setError(null)
    try {
      const [nextVehicles, nextSession] = await Promise.all([api.listVehicles(), api.getSession()])
      setVehicles(nextVehicles)
      setSession(nextSession)
      if (nextSession) {
        setContacts(await api.listContacts())
      } else {
        setContacts([])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de charger les données.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true

    async function load() {
      try {
        const [nextVehicles, nextSession] = await Promise.all([api.listVehicles(), api.getSession()])
        if (!active) return
        setVehicles(nextVehicles)
        setSession(nextSession)
        if (nextSession) {
          setContacts(await api.listContacts())
        }
      } catch (err) {
        if (!active) return
        setError(err instanceof Error ? err.message : 'Impossible de charger les données.')
      } finally {
        if (active) setLoading(false)
      }
    }

    void load()
    return () => {
      active = false
    }
  }, [])

  const login = useCallback(
    async (email: string, password: string) => {
      const nextSession = await api.login(email, password)
      setSession(nextSession)
      await refresh()
    },
    [refresh],
  )

  const logout = useCallback(async () => {
    await api.logout()
    setSession(null)
    setContacts([])
  }, [])

  const saveTestimonial = useCallback((input: TestimonialInput, id?: string) => {
    if (id) testimonialStore.update(id, input)
    else testimonialStore.create(input)
    setTestimonials(testimonialStore.list())
  }, [])

  const removeTestimonial = useCallback((id: string) => {
    testimonialStore.remove(id)
    setTestimonials(testimonialStore.list())
  }, [])

  const value = useMemo(
    () => ({
      vehicles,
      contacts,
      testimonials,
      session,
      loading,
      error,
      refresh,
      login,
      logout,
      saveTestimonial,
      removeTestimonial,
    }),
    [vehicles, contacts, testimonials, session, loading, error, refresh, login, logout, saveTestimonial, removeTestimonial],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
