import { Link } from 'react-router-dom'
import { Seo } from '../../components/seo/Seo'
import { RentStatusBadge, StatusBadge } from '../../components/ui/Badge'
import { ButtonLink } from '../../components/ui/Button'
import { useApp } from '../../hooks/useApp'
import { formatDailyPrice, formatPrice, vehicleTitle } from '../../lib/format'
import { optimizedImageUrl } from '../../lib/images'
import { vehicleToInput } from '../../lib/offers'
import { vehiclePrimaryImage } from '../../lib/vehicleImages'
import { api } from '../../services/api'
import type { Vehicle } from '../../types'

export function AdminVehiclesPage() {
  const { vehicles, refresh } = useApp()

  async function toggleSold(id: string) {
    const vehicle = vehicles.find((item) => item.id === id)
    if (!vehicle) return
    await api.updateVehicle(id, {
      ...vehicleToInput(vehicle),
      status: vehicle.status === 'sold' ? 'available' : 'sold',
      featured: vehicle.status === 'sold' ? vehicle.featured : false,
    })
    await refresh()
  }

  async function toggleRented(id: string) {
    const vehicle = vehicles.find((item) => item.id === id)
    if (!vehicle) return
    await api.updateVehicle(id, {
      ...vehicleToInput(vehicle),
      rent_status: vehicle.rent_status === 'rented' ? 'available' : 'rented',
    })
    await refresh()
  }

  async function toggleFeatured(id: string) {
    const vehicle = vehicles.find((item) => item.id === id)
    if (!vehicle) return
    await api.updateVehicle(id, {
      ...vehicleToInput(vehicle),
      featured: !vehicle.featured,
    })
    await refresh()
  }

  async function remove(id: string) {
    if (!window.confirm('Supprimer ce véhicule ?')) return
    await api.deleteVehicle(id)
    await refresh()
  }

  return (
    <>
      <Seo title="Véhicules | Admin Ivoire Motors" description="Gestion des véhicules" path="/admin/vehicules" noIndex />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="font-display text-[1.85rem] leading-none md:text-5xl">Véhicules</h1>
        <ButtonLink to="/admin/vehicules/nouveau" className="w-full sm:w-auto">Ajouter un véhicule</ButtonLink>
      </div>

      <div className="mt-5 grid gap-3 md:hidden">
        {vehicles.map((vehicle) => (
          <VehicleAdminCard
            key={vehicle.id}
            vehicle={vehicle}
            onToggleSold={() => void toggleSold(vehicle.id)}
            onToggleRented={() => void toggleRented(vehicle.id)}
            onToggleFeatured={() => void toggleFeatured(vehicle.id)}
            onRemove={() => void remove(vehicle.id)}
          />
        ))}
      </div>

      <div className="mt-6 hidden min-w-0 overflow-hidden bg-white md:block">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-ivory text-muted">
              <tr>
                <th className="px-4 py-3 font-medium">Véhicule</th>
                <th className="px-4 py-3 font-medium">Services</th>
                <th className="px-4 py-3 font-medium">Tarifs</th>
                <th className="px-4 py-3 font-medium">Statut</th>
                <th className="px-4 py-3 font-medium">Vedette</th>
                <th className="px-4 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => {
                const image = vehiclePrimaryImage(vehicle)
                return (
                  <tr key={vehicle.id} className="border-t border-gray-100">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {image ? (
                          <img src={optimizedImageUrl(image.url, 160)} alt="" className="h-12 w-16 rounded-lg object-cover" />
                        ) : (
                          <div className="h-12 w-16 bg-ivory" />
                        )}
                        <div>
                          <p className="font-medium">{vehicleTitle(vehicle.brand, vehicle.model)}</p>
                          <p className="text-xs text-muted">{vehicle.year}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {[vehicle.for_sale ? 'Vente' : null, vehicle.for_rent ? 'Location' : null].filter(Boolean).join(' · ')}
                    </td>
                    <td className="px-4 py-3">
                      <div className="grid gap-1">
                        {vehicle.for_sale ? <span>{formatPrice(vehicle.price)}</span> : null}
                        {vehicle.for_rent ? <span>{formatDailyPrice(vehicle.rental_daily_price ?? 0)}</span> : null}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1.5">
                        {vehicle.for_sale ? <StatusBadge status={vehicle.status} /> : null}
                        {vehicle.for_rent ? <RentStatusBadge status={vehicle.rent_status} /> : null}
                      </div>
                    </td>
                    <td className="px-4 py-3">{vehicle.featured ? 'Oui' : 'Non'}</td>
                    <td className="px-4 py-3">
                      <VehicleActions
                        vehicle={vehicle}
                        onToggleSold={() => void toggleSold(vehicle.id)}
                        onToggleRented={() => void toggleRented(vehicle.id)}
                        onToggleFeatured={() => void toggleFeatured(vehicle.id)}
                        onRemove={() => void remove(vehicle.id)}
                      />
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
      {vehicles.length === 0 ? (
        <div className="mt-6">
          <ButtonLink to="/admin/vehicules/nouveau" className="w-full sm:w-auto">Ajouter le premier véhicule</ButtonLink>
        </div>
      ) : null}
    </>
  )
}

function VehicleAdminCard({
  vehicle,
  onToggleSold,
  onToggleRented,
  onToggleFeatured,
  onRemove,
}: {
  vehicle: Vehicle
  onToggleSold: () => void
  onToggleRented: () => void
  onToggleFeatured: () => void
  onRemove: () => void
}) {
  const image = vehiclePrimaryImage(vehicle)
  return (
    <article className="bg-white p-4">
      <div className="flex gap-3">
        {image ? (
          <img src={optimizedImageUrl(image.url, 240)} alt="" className="h-20 w-28 shrink-0 object-cover" />
        ) : (
          <div className="h-20 w-28 shrink-0 bg-ivory" />
        )}
        <div className="min-w-0">
          <p className="font-medium break-words">{vehicleTitle(vehicle.brand, vehicle.model)}</p>
          <p className="mt-1 text-xs text-muted">{vehicle.year}</p>
          <p className="mt-2 text-sm">
            {[vehicle.for_sale ? 'Vente' : null, vehicle.for_rent ? 'Location' : null].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>
      <div className="mt-3 grid gap-1 text-sm">
        {vehicle.for_sale ? <span>{formatPrice(vehicle.price)}</span> : null}
        {vehicle.for_rent ? <span>{formatDailyPrice(vehicle.rental_daily_price ?? 0)}</span> : null}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {vehicle.for_sale ? <StatusBadge status={vehicle.status} /> : null}
        {vehicle.for_rent ? <RentStatusBadge status={vehicle.rent_status} /> : null}
        {vehicle.featured ? <span className="inline-flex items-center bg-ivory px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase">Vedette</span> : null}
      </div>
      <div className="mt-4">
        <VehicleActions
          vehicle={vehicle}
          stacked
          onToggleSold={onToggleSold}
          onToggleRented={onToggleRented}
          onToggleFeatured={onToggleFeatured}
          onRemove={onRemove}
        />
      </div>
    </article>
  )
}

function VehicleActions({
  vehicle,
  stacked = false,
  onToggleSold,
  onToggleRented,
  onToggleFeatured,
  onRemove,
}: {
  vehicle: Vehicle
  stacked?: boolean
  onToggleSold: () => void
  onToggleRented: () => void
  onToggleFeatured: () => void
  onRemove: () => void
}) {
  const actionClass = stacked
    ? 'inline-flex min-h-11 w-full items-center justify-center border border-black/10 px-3 text-sm font-medium'
    : 'text-sm font-medium hover:underline'

  return (
    <div className={stacked ? 'grid grid-cols-2 gap-2' : 'flex flex-wrap gap-2'}>
      <Link to={`/admin/vehicules/${vehicle.id}`} className={`${actionClass} text-gold-deep`}>Modifier</Link>
      {vehicle.for_sale ? (
        <button type="button" className={actionClass} onClick={onToggleSold}>
          {vehicle.status === 'sold' ? 'Remettre en vente' : 'Marquer vendu'}
        </button>
      ) : null}
      {vehicle.for_rent ? (
        <button type="button" className={actionClass} onClick={onToggleRented}>
          {vehicle.rent_status === 'rented' ? 'Remettre en location' : 'Marquer loué'}
        </button>
      ) : null}
      <button type="button" className={actionClass} onClick={onToggleFeatured}>
        {vehicle.featured ? 'Retirer vedette' : 'Mettre en vedette'}
      </button>
      <button type="button" className={`${actionClass} text-red-600`} onClick={onRemove}>
        Supprimer
      </button>
    </div>
  )
}
