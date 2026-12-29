import { Link } from 'react-router-dom'
import { Seo } from '../../components/seo/Seo'
import { RentStatusBadge, StatusBadge } from '../../components/ui/Badge'
import { ButtonLink } from '../../components/ui/Button'
import { useApp } from '../../hooks/useApp'
import { formatDailyPrice, formatPrice, vehicleTitle } from '../../lib/format'
import { optimizedImageUrl } from '../../lib/images'
import { vehicleToInput } from '../../lib/offers'
import { api } from '../../services/api'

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
        <h1 className="font-display text-5xl">Véhicules</h1>
        <ButtonLink to="/admin/vehicules/nouveau">Ajouter un véhicule</ButtonLink>
      </div>

      <div className="mt-6 overflow-hidden bg-white">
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
                const image = vehicle.images[0]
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
                      <div className="flex flex-wrap gap-2">
                        <Link to={`/admin/vehicules/${vehicle.id}`} className="text-sm font-medium text-gold-deep hover:underline">Modifier</Link>
                        {vehicle.for_sale ? (
                          <button type="button" className="text-sm font-medium hover:underline" onClick={() => void toggleSold(vehicle.id)}>
                            {vehicle.status === 'sold' ? 'Remettre en vente' : 'Marquer vendu'}
                          </button>
                        ) : null}
                        {vehicle.for_rent ? (
                          <button type="button" className="text-sm font-medium hover:underline" onClick={() => void toggleRented(vehicle.id)}>
                            {vehicle.rent_status === 'rented' ? 'Remettre en location' : 'Marquer loué'}
                          </button>
                        ) : null}
                        <button type="button" className="text-sm font-medium hover:underline" onClick={() => void toggleFeatured(vehicle.id)}>
                          {vehicle.featured ? 'Retirer vedette' : 'Mettre en vedette'}
                        </button>
                        <button type="button" className="text-sm font-medium text-red-600 hover:underline" onClick={() => void remove(vehicle.id)}>
                          Supprimer
                        </button>
                      </div>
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
          <ButtonLink to="/admin/vehicules/nouveau">Ajouter le premier véhicule</ButtonLink>
        </div>
      ) : null}
    </>
  )
}
