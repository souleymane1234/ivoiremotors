import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { Button, ButtonAnchor } from '../components/ui/Button'
import { Input, Label, Select, Textarea } from '../components/ui/Field'
import { company } from '../data/company'
import { useApp } from '../hooks/useApp'
import { vehicleTitle } from '../lib/format'
import { generalInquiryMessage, telUrl, whatsappUrl } from '../lib/whatsapp'
import { api } from '../services/api'
import type { ContactService } from '../types'

export function ContactPage() {
  const { vehicles } = useApp()
  const [params] = useSearchParams()
  const preset = vehicles.find((vehicle) => vehicle.slug === params.get('vehicule'))
  const [service, setService] = useState<ContactService>(params.get('service') === 'location' ? 'location' : 'vente')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [vehicleId, setVehicleId] = useState(preset?.id ?? '')
  const [message, setMessage] = useState('')
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [sending, setSending] = useState(false)
  const vehicle = vehicles.find((item) => item.id === vehicleId)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setSending(true)
    setError(null)
    try {
      await api.createContact({
        full_name: name,
        phone,
        email: email || undefined,
        vehicle_id: vehicle?.id,
        vehicle_label: vehicle ? vehicleTitle(vehicle.brand, vehicle.model) : undefined,
        service,
        message,
      })
      setDone(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Envoi impossible.')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <Seo title="Contact | Ivoire Motors" description="Contactez Ivoire Motors par téléphone, WhatsApp ou formulaire." path="/contact" />
      <PageHero kicker="Contact" title="Parlons de votre véhicule." text="Vente ou location, un conseiller vous répond. Aucune transaction ne se fait en ligne." />
      <section className="container-page grid gap-6 py-8 md:gap-8 md:py-12 lg:grid-cols-[1fr_320px]">
        {done ? (
          <div className="bg-white p-5 md:p-8">
            <h2 className="font-display text-2xl md:text-4xl">Message reçu</h2>
            <p className="mt-4 text-muted">Nous vous recontactons rapidement au {phone}.</p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-3 bg-white p-4 md:gap-4 md:p-8">
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="name">Nom complet</Label>
                <Input id="name" required value={name} onChange={(event) => setName(event.target.value)} />
              </div>
              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" required minLength={6} value={phone} onChange={(event) => setPhone(event.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="service">Service</Label>
                <Select id="service" value={service} onChange={(event) => setService(event.target.value as ContactService)}>
                  <option value="vente">Vente</option>
                  <option value="location">Location</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="vehicle">Véhicule</Label>
                <Select id="vehicle" value={vehicleId} onChange={(event) => setVehicleId(event.target.value)}>
                  <option value="">Non précisé</option>
                  {vehicles.map((item) => <option key={item.id} value={item.id}>{vehicleTitle(item.brand, item.model)}</option>)}
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" required minLength={4} value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <Button type="submit" className="w-full sm:w-fit sm:justify-self-start" disabled={sending}>{sending ? 'Envoi…' : 'Envoyer'}</Button>
          </form>
        )}
        <aside className="bg-charcoal p-5 text-ivory md:p-6">
          <h2 className="font-display text-2xl md:text-3xl">Showroom</h2>
          <p className="mt-4 text-sm leading-7 text-ivory/75">{company.address}</p>
          <p className="mt-4 text-sm"><a href={telUrl()} className="inline-flex min-h-11 items-center hover:text-gold">{company.phoneDisplay}</a></p>
          <p className="text-sm"><a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold">{company.email}</a></p>
          <ul className="mt-5 space-y-2 text-sm text-ivory/70">
            {company.hours.map((hour) => <li key={hour.days}>{hour.days} · {hour.time}</li>)}
          </ul>
          <div className="mt-6 grid gap-2 sm:flex sm:flex-wrap">
            <ButtonAnchor href={telUrl()} variant="primary" className="w-full sm:w-auto">Appeler</ButtonAnchor>
            <ButtonAnchor href={whatsappUrl(generalInquiryMessage())} target="_blank" rel="noreferrer" variant="gold-ghost" className="w-full sm:w-auto">WhatsApp</ButtonAnchor>
          </div>
        </aside>
      </section>
    </>
  )
}
