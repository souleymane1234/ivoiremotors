import { Link } from 'react-router-dom'
import { Seo } from '../../components/seo/Seo'
import { useApp } from '../../hooks/useApp'
import { isAvailableForRent, isAvailableForSale } from '../../lib/offers'
import { isReservationRequest } from '../../lib/reservation'

export function AdminDashboardPage() {
  const { vehicles, contacts, testimonials } = useApp()
  const reservations = contacts.filter(isReservationRequest)
  const stats = [
    { label: 'Véhicules', value: vehicles.length },
    { label: 'À vendre', value: vehicles.filter((vehicle) => isAvailableForSale(vehicle)).length },
    { label: 'À louer', value: vehicles.filter((vehicle) => isAvailableForRent(vehicle)).length },
    { label: 'Réservations en attente', value: reservations.filter((item) => item.status === 'nouveau' || item.status === 'en_cours').length },
    { label: 'Demandes', value: contacts.filter((item) => !isReservationRequest(item)).length },
    { label: 'Témoignages publiés', value: testimonials.filter((item) => item.published).length },
  ]

  const links = [
    { to: '/admin/vehicules', title: 'Véhicules', text: 'Prix de vente, tarif journalier, photos et disponibilité.' },
    { to: '/admin/reservations', title: 'Réservations', text: 'Confirmer ou refuser les demandes de location.' },
    { to: '/admin/demandes', title: 'Demandes de contact', text: 'Messages vente et questions générales.' },
    { to: '/admin/temoignages', title: 'Témoignages', text: 'Publier ou retirer les avis affichés sur l’accueil.' },
  ]

  return (
    <>
      <Seo title="Tableau de bord | Admin Ivoire Motors" description="Administration Ivoire Motors" path="/admin" noIndex />
      <h1 className="font-display text-[1.85rem] leading-none md:text-5xl">Tableau de bord</h1>
      <div className="mt-5 grid grid-cols-2 gap-3 md:mt-8 md:gap-4 xl:grid-cols-3">
        {stats.map((stat) => (
          <article key={stat.label} className="bg-white p-4 md:p-5">
            <p className="text-xs tracking-[0.16em] text-muted uppercase">{stat.label}</p>
            <p className="mt-2 font-display text-3xl md:mt-3 md:text-4xl">{stat.value}</p>
          </article>
        ))}
      </div>
      <div className="mt-5 grid gap-3 md:mt-8 md:grid-cols-2 md:gap-4">
        {links.map((item) => (
          <Link key={item.to} to={item.to} className="bg-white p-4 transition hover:border-gold md:p-6">
            <h2 className="font-display text-2xl md:text-3xl">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted">{item.text}</p>
          </Link>
        ))}
      </div>
    </>
  )
}
