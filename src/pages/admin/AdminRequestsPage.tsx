import { Seo } from '../../components/seo/Seo'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Field'
import { useApp } from '../../hooks/useApp'
import { formatDate } from '../../lib/format'
import { isReservationRequest } from '../../lib/reservation'
import { api } from '../../services/api'
import type { ContactStatus } from '../../types'

const statuses: Array<{ value: ContactStatus; label: string }> = [
  { value: 'nouveau', label: 'Nouveau' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'contacte', label: 'Contacté' },
  { value: 'cloture', label: 'Clôturé' },
]

function reservationLabel(status: ContactStatus) {
  if (status === 'contacte') return 'Confirmée'
  if (status === 'cloture') return 'Refusée'
  return 'En attente'
}

export function AdminRequestsPage({ mode }: { mode: 'reservations' | 'contacts' }) {
  const { contacts, refresh } = useApp()
  const items = contacts.filter((contact) => (mode === 'reservations' ? isReservationRequest(contact) : !isReservationRequest(contact)))
  const reservations = mode === 'reservations'

  async function updateStatus(id: string, status: ContactStatus) {
    await api.updateContactStatus(id, status)
    await refresh()
  }

  return (
    <>
      <Seo
        title={reservations ? 'Réservations | Admin Ivoire Motors' : 'Demandes | Admin Ivoire Motors'}
        description="Suivi des demandes"
        path={reservations ? '/admin/reservations' : '/admin/demandes'}
        noIndex
      />
      <h1 className="font-display text-[1.85rem] leading-tight break-words md:text-5xl">{reservations ? 'Réservations' : 'Demandes de contact'}</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted">
        {reservations
          ? 'Une réservation confirmée ou refusée reste une réponse commerciale. Aucun paiement n’est associé.'
          : 'Messages reçus pour la vente et les questions qui ne sont pas une réservation datée.'}
      </p>
      <div className="mt-6 grid gap-4">
        {items.length === 0 ? (
          <p className="bg-white p-6 text-muted">Aucune demande pour le moment.</p>
        ) : (
          items.map((contact) => (
            <article key={contact.id} className="bg-white p-4 md:p-5">
              <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                <div>
                  <h2 className="font-display text-2xl break-words md:text-3xl">{contact.full_name}</h2>
                  <p className="mt-1 text-sm text-muted">{formatDate(contact.created_at)}</p>
                </div>
                {reservations ? (
                  <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center">
                    <span className="col-span-2 inline-flex min-h-11 items-center bg-ivory px-3 text-xs tracking-[0.14em] uppercase sm:col-span-1">{reservationLabel(contact.status)}</span>
                    <Button type="button" className="w-full sm:w-auto" onClick={() => void updateStatus(contact.id, 'contacte')}>Confirmer</Button>
                    <Button type="button" variant="ghost" className="w-full sm:w-auto" onClick={() => void updateStatus(contact.id, 'cloture')}>Refuser</Button>
                  </div>
                ) : (
                  <Select
                    value={contact.status}
                    onChange={(event) => void updateStatus(contact.id, event.target.value as ContactStatus)}
                    className="w-full md:w-44"
                    aria-label="Statut de la demande"
                  >
                    {statuses.map((status) => (
                      <option key={status.value} value={status.value}>{status.label}</option>
                    ))}
                  </Select>
                )}
              </div>
              <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                <div><dt className="text-xs tracking-[0.14em] text-muted uppercase">Téléphone</dt><dd className="mt-1 font-medium">{contact.phone}</dd></div>
                <div><dt className="text-xs tracking-[0.14em] text-muted uppercase">E-mail</dt><dd className="mt-1 font-medium">{contact.email || '—'}</dd></div>
                <div><dt className="text-xs tracking-[0.14em] text-muted uppercase">Service</dt><dd className="mt-1 font-medium">{contact.service === 'location' ? 'Location' : contact.service === 'vente' ? 'Vente' : 'Non précisé'}</dd></div>
                <div><dt className="text-xs tracking-[0.14em] text-muted uppercase">Véhicule</dt><dd className="mt-1 font-medium">{contact.vehicle_label || 'Non précisé'}</dd></div>
              </dl>
              <p className="mt-4 text-sm leading-6 whitespace-pre-line">{contact.message}</p>
            </article>
          ))
        )}
      </div>
    </>
  )
}
