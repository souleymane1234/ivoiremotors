import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { Button, ButtonAnchor } from '../components/ui/Button'
import { Input, Label, Select, Textarea } from '../components/ui/Field'
import { useApp } from '../hooks/useApp'
import { formatDailyPrice, formatPrice, vehicleTitle } from '../lib/format'
import { isAvailableForRent } from '../lib/offers'
import { buildReservationMessage, rentalDays, rentalEstimate } from '../lib/reservation'
import { rentalInquiryMessage, whatsappUrl } from '../lib/whatsapp'
import { api } from '../services/api'

export function ReservationPage() {
  const { vehicles } = useApp()
  const [params] = useSearchParams()
  const rentals = vehicles.filter((vehicle) => vehicle.for_rent)
  const initial = params.get('vehicule') ?? ''
  const fallbackId = rentals.find((vehicle) => vehicle.slug === initial)?.id ?? rentals[0]?.id ?? ''
  const [chosenId, setChosenId] = useState<string | null>(null)
  const vehicleId = chosenId ?? fallbackId
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [start, setStart] = useState('')
  const [end, setEnd] = useState('')
  const [note, setNote] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [done, setDone] = useState(false)
  const [sending, setSending] = useState(false)

  const vehicle = rentals.find((item) => item.id === vehicleId) ?? null
  const daily = vehicle?.rental_daily_price ?? 0
  const days = rentalDays(start, end)
  const estimate = rentalEstimate(daily, start, end)

  async function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError(null)
    if (!vehicle || !vehicle.rental_daily_price) {
      setError('Choisissez un véhicule à louer.')
      return
    }
    if (!isAvailableForRent(vehicle)) {
      setError('Ce véhicule est déjà loué.')
      return
    }
    if (!days || estimate === null) {
      setError('Indiquez une date de fin égale ou postérieure à la date de début.')
      return
    }
    setSending(true)
    try {
      await api.createContact({
        full_name: name,
        phone,
        email: email || undefined,
        vehicle_id: vehicle.id,
        vehicle_label: vehicleTitle(vehicle.brand, vehicle.model),
        service: 'location',
        message: buildReservationMessage({
          start,
          end,
          days,
          estimate,
          dailyPrice: vehicle.rental_daily_price,
          note,
        }),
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
      <Seo
        title="Demande de réservation | Ivoire Motors"
        description="Demandez la location d’un véhicule. Estimation selon la durée, confirmation par Ivoire Motors, sans paiement en ligne."
        path="/reservation"
      />
      <PageHero
        kicker="Location"
        title="Demander une réservation."
        text="Votre demande reste en attente jusqu’à confirmation par l’entreprise. Aucun paiement n’est demandé sur ce site."
      />
      <section className="container-page grid gap-6 py-8 md:gap-8 md:py-12 lg:grid-cols-[1fr_320px]">
        {done ? (
          <div className="bg-white p-5 md:p-8">
            <h2 className="font-display text-2xl md:text-4xl">Demande envoyée</h2>
            <p className="mt-4 leading-7 text-muted">
              Elle est en attente de confirmation. Nous vous contactons au {phone} pour valider les dates et les modalités.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-3 bg-white p-4 md:gap-4 md:p-8">
            <div>
              <Label htmlFor="name">Nom complet</Label>
              <Input id="name" required value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="phone">Téléphone</Label>
                <Input id="phone" required minLength={6} value={phone} onChange={(event) => setPhone(event.target.value)} />
              </div>
              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <Label htmlFor="start">Date de début</Label>
                <Input id="start" type="date" required value={start} onChange={(event) => setStart(event.target.value)} />
              </div>
              <div>
                <Label htmlFor="end">Date de fin</Label>
                <Input id="end" type="date" required value={end} onChange={(event) => setEnd(event.target.value)} />
              </div>
            </div>
            <div>
              <Label htmlFor="vehicle">Véhicule souhaité</Label>
              <Select id="vehicle" value={vehicleId} onChange={(event) => setChosenId(event.target.value)}>
                {rentals.map((item) => (
                  <option key={item.id} value={item.id}>
                    {vehicleTitle(item.brand, item.model)} — {formatDailyPrice(item.rental_daily_price ?? 0)}
                    {item.rent_status === 'rented' ? ' (loué)' : ''}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="note">Message complémentaire</Label>
              <Textarea id="note" value={note} onChange={(event) => setNote(event.target.value)} />
            </div>
            {error ? <p className="text-sm text-red-700">{error}</p> : null}
            <Button type="submit" className="w-full sm:w-fit sm:justify-self-start" disabled={sending}>{sending ? 'Envoi…' : 'Envoyer la demande'}</Button>
          </form>
        )}
        <aside className="h-fit bg-ink p-5 text-ivory md:p-6">
          <p className="text-xs tracking-[0.2em] text-gold uppercase">Estimation</p>
          <p className="mt-4 font-display text-3xl md:text-4xl">{estimate !== null ? formatPrice(estimate) : '—'}</p>
          <p className="mt-3 text-sm leading-6 text-ivory/70">
            {vehicle ? `${vehicleTitle(vehicle.brand, vehicle.model)} · ${formatDailyPrice(daily)}` : 'Sélectionnez un véhicule'}
            {days ? ` · ${days} jour${days > 1 ? 's' : ''}` : ''}
          </p>
          <p className="mt-5 text-xs leading-5 text-ivory/50">Montant indicatif, confirmé par Ivoire Motors avant toute remise de clés.</p>
          {vehicle ? (
            <ButtonAnchor
              href={whatsappUrl(rentalInquiryMessage(vehicle.brand, vehicle.model, daily))}
              target="_blank"
              rel="noreferrer"
              variant="gold-ghost"
              className="mt-6 w-full sm:w-fit"
            >
              Écrire sur WhatsApp
            </ButtonAnchor>
          ) : null}
        </aside>
      </section>
    </>
  )
}
