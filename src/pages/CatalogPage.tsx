import { useEffect, useMemo, useState } from 'react'
import { NavLink, useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { CatalogFilters } from '../components/vehicles/CatalogFilters'
import { VehicleGrid } from '../components/vehicles/VehicleGrid'
import { Input, Select } from '../components/ui/Field'
import { useApp } from '../hooks/useApp'
import { applyCatalogFilters, filtersFromSearchParams, filtersToSearchParams } from '../lib/catalog'
import { cn } from '../lib/format'
import { isAvailableForRent, isAvailableForSale, vehiclesForOffer } from '../lib/offers'
import type { CatalogFilters as Filters, OfferType } from '../types'

export function CatalogPage({ offer = 'sale' }: { offer?: OfferType }) {
  const { vehicles, loading, error } = useApp()
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const filters = useMemo(() => filtersFromSearchParams(params), [params])
  const listed = useMemo(() => vehiclesForOffer(vehicles, offer), [vehicles, offer])
  const results = useMemo(() => applyCatalogFilters(listed, filters, offer), [listed, filters, offer])
  const availableCount = results.filter((vehicle) => (offer === 'rent' ? isAvailableForRent(vehicle) : isAvailableForSale(vehicle))).length
  const isRent = offer === 'rent'

  function updateFilters(next: Filters) {
    setParams(filtersToSearchParams(next), { replace: true })
  }

  const search = params.toString()

  useEffect(() => {
    if (!filtersOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [filtersOpen])

  return (
    <>
      <Seo
        title={isRent ? 'Louer une voiture | Ivoire Motors' : 'Acheter une voiture | Ivoire Motors'}
        description={
          isRent
            ? 'Location de véhicules à Abidjan. Tarifs journaliers en FCFA, demande de réservation sans paiement en ligne.'
            : 'Vente de véhicules sélectionnés à Abidjan. Prix affichés en FCFA, contact direct avec Ivoire Motors.'
        }
        path={isRent ? '/louer' : '/acheter'}
      />
      <PageHero
        kicker={isRent ? 'Location' : 'Vente'}
        title={isRent ? 'Louer une voiture.' : 'Acheter une voiture.'}
        text={
          isRent
            ? 'Parcourez les véhicules disponibles à la journée. L’estimation se calcule ensuite selon vos dates.'
            : 'Une collection claire, filtrable, avec le prix, le kilométrage et la disponibilité de chaque véhicule.'
        }
      />
      <section className="container-page py-6 md:py-14">
        <div className="mb-6 flex flex-wrap gap-2">
          <NavLink to={{ pathname: '/acheter', search }} className={({ isActive }) => cn('inline-flex min-h-11 items-center px-4 text-sm font-semibold', isActive || !isRent ? 'bg-ink text-ivory' : 'bg-white text-muted')}>
            Vente
          </NavLink>
          <NavLink to={{ pathname: '/louer', search }} className={({ isActive }) => cn('inline-flex min-h-11 items-center px-4 text-sm font-semibold', isActive || isRent ? 'bg-ink text-ivory' : 'bg-white text-muted')}>
            Location
          </NavLink>
        </div>
        <div className="mb-6 grid grid-cols-2 gap-2 md:grid-cols-[1fr_220px_auto] md:gap-3">
          <label className="relative col-span-2 block md:col-span-1">
            <Search className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted md:left-3.5" size={16} />
            <Input
              value={filters.query}
              onChange={(event) => updateFilters({ ...filters, query: event.target.value })}
              placeholder="Marque ou modèle"
              className="pl-9 md:pl-11"
              aria-label="Rechercher un véhicule"
            />
          </label>
          <Select value={filters.sort} onChange={(event) => updateFilters({ ...filters, sort: event.target.value as Filters['sort'] })} aria-label="Trier les véhicules">
            <option value="recent">Plus récents</option>
            <option value="price_asc">{isRent ? 'Tarif croissant' : 'Prix croissant'}</option>
            <option value="price_desc">{isRent ? 'Tarif décroissant' : 'Prix décroissant'}</option>
          </Select>
          <button type="button" className="inline-flex min-h-11 items-center justify-center gap-2 border border-black/10 bg-white px-3 text-sm font-semibold lg:hidden" onClick={() => setFiltersOpen(true)}>
            <SlidersHorizontal size={16} />
            Filtres
          </button>
        </div>
        <p className="mb-6 text-sm text-muted">
          {availableCount} {availableCount > 1 ? 'disponibles' : 'disponible'} · {results.length} {results.length > 1 ? 'résultats' : 'résultat'}
        </p>
        {loading ? <p className="text-muted">Chargement de la collection…</p> : error ? <p className="text-muted">{error}</p> : (
          <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
            <aside
              className={
                filtersOpen
                  ? 'fixed inset-0 z-[60] overflow-y-auto bg-ink/50 lg:static lg:z-auto lg:overflow-visible lg:bg-transparent'
                  : 'hidden lg:block'
              }
              onClick={() => setFiltersOpen(false)}
            >
              <div
                className={filtersOpen ? 'ml-auto flex min-h-full w-[min(100%,380px)] flex-col bg-ivory p-4 pb-[calc(1rem+env(safe-area-inset-bottom))] lg:ml-0 lg:w-auto lg:bg-transparent lg:p-0' : undefined}
                onClick={(event) => event.stopPropagation()}
              >
                {filtersOpen ? (
                  <div className="mb-3 flex justify-end lg:hidden">
                    <button type="button" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold" onClick={() => setFiltersOpen(false)}>Fermer</button>
                  </div>
                ) : null}
                <CatalogFilters vehicles={listed} filters={filters} offer={offer} onChange={updateFilters} />
                {filtersOpen ? (
                  <button type="button" className="sticky bottom-3 mt-4 min-h-11 w-full bg-ink text-sm font-semibold text-ivory lg:hidden" onClick={() => setFiltersOpen(false)}>
                    Voir les résultats
                  </button>
                ) : null}
              </div>
            </aside>
            <VehicleGrid vehicles={results} offer={offer} />
          </div>
        )}
      </section>
    </>
  )
}
