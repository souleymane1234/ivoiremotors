import { Link } from 'react-router-dom'
import { OfferBadge, VehicleStatusBadges } from '../ui/Badge'
import { formatDailyPrice, formatMileage, formatPrice, vehicleTitle } from '../../lib/format'
import { optimizedImageUrl } from '../../lib/images'
import { catalogPrice, vehicleDetailPath } from '../../lib/offers'
import { vehiclePrimaryImage } from '../../lib/vehicleImages'
import type { OfferType, Vehicle } from '../../types'

export function VehicleCard({ vehicle, offer }: { vehicle: Vehicle; offer: OfferType }) {
  const image = vehiclePrimaryImage(vehicle)
  const title = vehicleTitle(vehicle.brand, vehicle.model)
  const price = catalogPrice(vehicle, offer)

  return (
    <article className="group flex h-full flex-col bg-white">
      <Link to={vehicleDetailPath(vehicle, offer)} className="relative block aspect-[16/10] overflow-hidden bg-charcoal">
        {image ? (
          <img
            src={optimizedImageUrl(image.url, 900)}
            alt={image.alt || title}
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
        ) : null}
        <div className="absolute top-4 left-4 flex gap-2">
          <OfferBadge offer={offer} />
          <VehicleStatusBadges vehicle={vehicle} offer={offer} />
        </div>
      </Link>
      <div className="flex flex-1 flex-col px-4 py-4 md:px-5 md:py-5">
        <p className="text-[11px] tracking-[0.16em] text-muted uppercase md:text-xs md:tracking-[0.18em]">{vehicle.brand}</p>
        <h3 className="mt-1 font-display text-2xl leading-tight font-medium break-words md:text-3xl md:leading-none">{vehicle.model}</h3>
        <p className="mt-3 text-sm text-muted md:mt-4">
          {vehicle.year} · {formatMileage(vehicle.mileage)} · {vehicle.transmission}
        </p>
        <p className="mt-3 font-display text-xl text-ink md:mt-4 md:text-2xl">
          {offer === 'rent' ? formatDailyPrice(price) : formatPrice(price)}
        </p>
        <Link
          to={vehicleDetailPath(vehicle, offer)}
          className="mt-3 inline-flex min-h-11 items-center text-sm font-semibold tracking-wide text-ink underline decoration-gold decoration-2 underline-offset-4 md:mt-4"
        >
          Voir les détails
        </Link>
      </div>
    </article>
  )
}
