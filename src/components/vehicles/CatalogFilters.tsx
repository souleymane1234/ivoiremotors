import { Input, Label, Select } from '../ui/Field'
import type { CatalogFilters as Filters, OfferType, Vehicle } from '../../types'

const fuels = ['Essence', 'Diesel', 'Hybride', 'Électrique']
const transmissions = ['Automatique', 'Manuelle']

export function CatalogFilters({
  vehicles,
  filters,
  offer,
  onChange,
}: {
  vehicles: Vehicle[]
  filters: Filters
  offer: OfferType
  onChange: (filters: Filters) => void
}) {
  const brands = [...new Set(vehicles.map((vehicle) => vehicle.brand))].sort()
  const models = [...new Set(vehicles.filter((vehicle) => !filters.brand || vehicle.brand === filters.brand).map((vehicle) => vehicle.model))].sort()
  const years = [...new Set(vehicles.map((vehicle) => vehicle.year))].sort((a, b) => b - a)
  const bodies = [...new Set(vehicles.map((vehicle) => vehicle.body_type))].sort()
  const priceLabel = offer === 'rent' ? 'Tarif / jour' : 'Prix'

  function set<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value, ...(key === 'brand' ? { model: '' } : {}) })
  }

  return (
    <div className="grid gap-4 bg-white p-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl">Filtres</h2>
        <button type="button" className="inline-flex min-h-11 items-center text-xs tracking-wide text-muted uppercase hover:text-ink" onClick={() => onChange({ ...filters, brand: '', model: '', minPrice: '', maxPrice: '', year: '', maxMileage: '', fuel: '', transmission: '', body: '' })}>
          Réinitialiser
        </button>
      </div>
      <div>
        <Label htmlFor="brand">Marque</Label>
        <Select id="brand" value={filters.brand} onChange={(event) => set('brand', event.target.value)}>
          <option value="">Toutes</option>
          {brands.map((brand) => <option key={brand}>{brand}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="model">Modèle</Label>
        <Select id="model" value={filters.model} onChange={(event) => set('model', event.target.value)}>
          <option value="">Tous</option>
          {models.map((model) => <option key={model}>{model}</option>)}
        </Select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label htmlFor="min">{`${priceLabel} min.`}</Label>
          <Input id="min" inputMode="numeric" value={filters.minPrice} onChange={(event) => set('minPrice', event.target.value)} />
        </div>
        <div>
          <Label htmlFor="max">{`${priceLabel} max.`}</Label>
          <Input id="max" inputMode="numeric" value={filters.maxPrice} onChange={(event) => set('maxPrice', event.target.value)} />
        </div>
      </div>
      <div>
        <Label htmlFor="year">Année</Label>
        <Select id="year" value={filters.year} onChange={(event) => set('year', event.target.value)}>
          <option value="">Toutes</option>
          {years.map((year) => <option key={year}>{year}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="km">Kilométrage max.</Label>
        <Input id="km" inputMode="numeric" value={filters.maxMileage} onChange={(event) => set('maxMileage', event.target.value)} />
      </div>
      <div>
        <Label htmlFor="fuel">Carburant</Label>
        <Select id="fuel" value={filters.fuel} onChange={(event) => set('fuel', event.target.value)}>
          <option value="">Tous</option>
          {fuels.map((fuel) => <option key={fuel}>{fuel}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="gear">Transmission</Label>
        <Select id="gear" value={filters.transmission} onChange={(event) => set('transmission', event.target.value)}>
          <option value="">Toutes</option>
          {transmissions.map((item) => <option key={item}>{item}</option>)}
        </Select>
      </div>
      <div>
        <Label htmlFor="body">Catégorie</Label>
        <Select id="body" value={filters.body} onChange={(event) => set('body', event.target.value)}>
          <option value="">Toutes</option>
          {bodies.map((body) => <option key={body}>{body}</option>)}
        </Select>
      </div>
    </div>
  )
}
