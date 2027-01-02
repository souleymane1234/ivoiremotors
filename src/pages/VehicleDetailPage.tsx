import { Phone, MessageCircle } from 'lucide-react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { PhotoGallery } from '../components/vehicles/PhotoGallery'
import { VehicleVideo } from '../components/vehicles/VehicleVideo'
import { OfferBadge, VehicleStatusBadges } from '../components/ui/Badge'
import { ButtonAnchor, ButtonLink } from '../components/ui/Button'
import { useApp } from '../hooks/useApp'
import { formatDailyPrice, formatMileage, formatPrice, vehicleTitle } from '../lib/format'
import { catalogPrice, isAvailableForRent, isAvailableForSale, offerFromSearch } from '../lib/offers'
import { orderedVehicleImages, vehiclePrimaryImage } from '../lib/vehicleImages'
import { rentalInquiryMessage, telUrl, vehicleInquiryMessage, whatsappUrl } from '../lib/whatsapp'
import type { OfferType } from '../types'

export function VehicleDetailPage() {
  const { slug = '' } = useParams()
  const [params, setParams] = useSearchParams()
  const { vehicles, loading } = useApp()
  const vehicle = vehicles.find((item) => item.slug === slug)

  if (loading) return <p className="container-page py-16 text-muted">Chargement…</p>
  if (!vehicle) {
    return (
      <div className="container-page py-20">
        <h1 className="font-display text-3xl md:text-5xl">Véhicule introuvable</h1>
        <ButtonLink to="/acheter" className="mt-8">Retour au catalogue</ButtonLink>
      </div>
    )
  }

  const offer: OfferType = offerFromSearch(params.get('offre'), vehicle)
  const title = vehicleTitle(vehicle.brand, vehicle.model)
  const price = catalogPrice(vehicle, offer)
  const available = offer === 'rent' ? isAvailableForRent(vehicle) : isAvailableForSale(vehicle)
  const message = offer === 'rent'
    ? rentalInquiryMessage(vehicle.brand, vehicle.model, price)
    : vehicleInquiryMessage(vehicle.brand, vehicle.model, price)

  const specs = [
    ['Année', String(vehicle.year)],
    ['Kilométrage', formatMileage(vehicle.mileage)],
    ['Carburant', vehicle.fuel],
    ['Transmission', vehicle.transmission],
    ['Places', String(vehicle.seats)],
    ['Portes', String(vehicle.doors)],
    ['Couleur', vehicle.color],
    ['Catégorie', vehicle.body_type],
  ]

  return (
    <>
      <Seo title={`${title} | Ivoire Motors`} description={vehicle.description} path={`/vehicules/${vehicle.slug}`} image={vehiclePrimaryImage(vehicle)?.url} />
      <article className="container-page min-w-0 py-6 md:py-14">
        <p className="text-sm leading-6 break-words text-muted">
          <Link to={offer === 'rent' ? '/louer' : '/acheter'} className="hover:text-ink">{offer === 'rent' ? 'Location' : 'Vente'}</Link>
          <span> / {title}</span>
        </p>
        <div className="mt-4 grid min-w-0 items-start gap-6 md:mt-6 md:gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.8fr)]">
          <PhotoGallery images={orderedVehicleImages(vehicle.images)} title={title} />
          <aside className="min-w-0 bg-white p-4 md:p-8 lg:sticky lg:top-28">
            <div className="flex flex-wrap gap-2">
              <OfferBadge offer={offer} />
              <VehicleStatusBadges vehicle={vehicle} offer={offer} />
            </div>
            <p className="mt-5 text-xs tracking-[0.2em] text-muted uppercase">{vehicle.brand}</p>
            <h1 className="mt-2 font-display text-[1.85rem] leading-tight break-words md:text-5xl md:leading-none">{vehicle.model}</h1>
            <p className="mt-3 text-sm text-muted">{vehicle.year} · {vehicle.condition}</p>
            <p className="mt-4 font-display text-2xl md:mt-6 md:text-4xl">{offer === 'rent' ? formatDailyPrice(price) : formatPrice(price)}</p>
            {vehicle.for_sale && vehicle.for_rent ? (
              <div className="mt-5 grid grid-cols-2 border border-black/10">
                {(['sale', 'rent'] as OfferType[]).map((item) => (
                  <button
                    key={item}
                    type="button"
                    className={`h-11 text-sm font-semibold ${offer === item ? 'bg-ink text-ivory' : 'bg-white'}`}
                    onClick={() => setParams({ offre: item === 'rent' ? 'location' : 'vente' })}
                  >
                    {item === 'rent' ? 'Location' : 'Vente'}
                  </button>
                ))}
              </div>
            ) : null}
            <div className="mt-6 grid gap-2">
              <ButtonAnchor href={whatsappUrl(message)} target="_blank" rel="noreferrer" variant="whatsapp" className="w-full">
                <MessageCircle size={16} /> Contacter sur WhatsApp
              </ButtonAnchor>
              <ButtonAnchor href={telUrl()} variant="dark" className="w-full">
                <Phone size={16} /> Appeler maintenant
              </ButtonAnchor>
              {offer === 'rent' ? (
                <ButtonLink to={available ? `/reservation?vehicule=${vehicle.slug}` : '/louer'} variant={available ? 'primary' : 'ghost'} className="w-full">
                  {available ? 'Demander une réservation' : 'Véhicule déjà loué'}
                </ButtonLink>
              ) : (
                <ButtonLink to={`/contact?service=vente&vehicule=${vehicle.slug}`} variant="secondary" className="w-full">
                  Demander des informations
                </ButtonLink>
              )}
            </div>
            <p className="mt-5 text-xs leading-5 text-muted">Aucun paiement en ligne. La confirmation se fait directement avec Ivoire Motors.</p>
          </aside>
        </div>

        {vehicle.video_url ? <VehicleVideo url={vehicle.video_url} title={title} /> : null}

        <section className="mt-8 grid min-w-0 gap-8 md:mt-14 md:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div>
            <h2 className="font-display text-2xl md:text-4xl">Description</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-charcoal md:mt-4 md:text-base md:leading-8">{vehicle.description}</p>
          </div>
          <div>
            <h2 className="font-display text-2xl md:text-4xl">Caractéristiques</h2>
            <dl className="mt-4 grid grid-cols-2 gap-px bg-black/10">
              {specs.map(([label, value]) => (
                <div key={label} className="min-w-0 bg-white p-3 sm:p-4">
                  <dt className="text-xs tracking-[0.14em] text-muted uppercase">{label}</dt>
                  <dd className="mt-1 font-medium break-words">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mt-8 md:mt-14">
          <h2 className="font-display text-2xl md:text-4xl">Équipements et options</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 md:mt-6 md:gap-3 lg:grid-cols-4">
            {vehicle.equipment.map((item) => (
              <li key={item} className="border border-black/10 bg-white px-4 py-3 text-sm">{item}</li>
            ))}
          </ul>
        </section>
      </article>
    </>
  )
}
