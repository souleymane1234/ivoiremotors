import { useMemo, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Label, Select } from '../ui/Field'
import { Button } from '../ui/Button'
import type { OfferType, Vehicle } from '../../types'

const saleBudgets = [
  { label: 'Tous les budgets', min: '', max: '' },
  { label: 'Moins de 15 M', min: '', max: '15000000' },
  { label: '15 à 30 M', min: '15000000', max: '30000000' },
  { label: '30 à 50 M', min: '30000000', max: '50000000' },
  { label: 'Plus de 50 M', min: '50000000', max: '' },
]

const rentBudgets = [
  { label: 'Tous les budgets', min: '', max: '' },
  { label: 'Moins de 40 000 / jour', min: '', max: '40000' },
  { label: '40 000 à 80 000', min: '40000', max: '80000' },
  { label: '80 000 à 150 000', min: '80000', max: '150000' },
  { label: 'Plus de 150 000', min: '150000', max: '' },
]

export function QuickSearch({ vehicles }: { vehicles: Vehicle[] }) {
  const navigate = useNavigate()
  const [offer, setOffer] = useState<OfferType>('sale')
  const [brand, setBrand] = useState('')
  const [budget, setBudget] = useState('0')
  const brands = useMemo(() => [...new Set(vehicles.map((vehicle) => vehicle.brand))].sort(), [vehicles])
  const budgets = offer === 'rent' ? rentBudgets : saleBudgets

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    const selected = budgets[Number(budget)] ?? budgets[0]
    const params = new URLSearchParams()
    if (brand) params.set('marque', brand)
    if (selected.min) params.set('prixMin', selected.min)
    if (selected.max) params.set('prixMax', selected.max)
    navigate({ pathname: offer === 'rent' ? '/louer' : '/acheter', search: params.toString() })
  }

  return (
    <form onSubmit={onSubmit} className="grid min-w-0 grid-cols-2 gap-2 bg-ivory p-3 text-ink shadow-2xl sm:gap-3 sm:p-4 lg:grid-cols-[1fr_1fr_1.2fr_auto] lg:items-end lg:gap-4 lg:p-6">
      <div>
        <Label htmlFor="type">Type</Label>
        <Select
          id="type"
          value={offer}
          onChange={(event) => {
            setOffer(event.target.value as OfferType)
            setBudget('0')
          }}
        >
          <option value="sale">Vente</option>
          <option value="rent">Location</option>
        </Select>
      </div>
      <div>
        <Label htmlFor="marque">Marque</Label>
        <Select id="marque" value={brand} onChange={(event) => setBrand(event.target.value)}>
          <option value="">Toutes</option>
          {brands.map((item) => <option key={item}>{item}</option>)}
        </Select>
      </div>
      <div className="col-span-2 lg:col-span-1">
        <Label htmlFor="budget">Budget</Label>
        <Select id="budget" value={budget} onChange={(event) => setBudget(event.target.value)}>
          {budgets.map((item, index) => <option key={item.label} value={index}>{item.label}</option>)}
        </Select>
      </div>
      <Button type="submit" size="md" className="col-span-2 w-full lg:col-span-1 lg:h-12 lg:w-auto lg:px-6 lg:text-[15px]">Rechercher</Button>
    </form>
  )
}
