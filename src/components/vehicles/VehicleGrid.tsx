import type { OfferType, Vehicle } from '../../types'
import { VehicleCard } from './VehicleCard'

export function VehicleGrid({ vehicles, offer }: { vehicles: Vehicle[]; offer: OfferType }) {
  if (vehicles.length === 0) {
    return (
      <div className="border border-dashed border-black/15 bg-white px-6 py-16 text-center">
        <p className="font-display text-3xl">Aucun véhicule pour ces critères</p>
        <p className="mt-3 text-sm text-muted">Élargissez la recherche ou changez de service.</p>
      </div>
    )
  }

  return (
    <div className="grid min-w-0 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} offer={offer} />
      ))}
    </div>
  )
}
