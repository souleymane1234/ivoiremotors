import { cn } from '../../lib/format'
import type { OfferType, RentStatus, Vehicle, VehicleStatus } from '../../types'

function Pill({ children, tone }: { children: string; tone: 'gold' | 'ink' | 'muted' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-2.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase',
        tone === 'gold' && 'bg-gold text-ink',
        tone === 'ink' && 'bg-ink text-ivory',
        tone === 'muted' && 'bg-black/10 text-muted',
      )}
    >
      {children}
    </span>
  )
}

export function StatusBadge({ status }: { status: VehicleStatus }) {
  return <Pill tone={status === 'available' ? 'gold' : 'muted'}>{status === 'available' ? 'Disponible' : 'Vendu'}</Pill>
}

export function RentStatusBadge({ status }: { status: RentStatus }) {
  return <Pill tone={status === 'available' ? 'gold' : 'muted'}>{status === 'available' ? 'Disponible' : 'Loué'}</Pill>
}

export function OfferBadge({ offer }: { offer: OfferType }) {
  return <Pill tone="ink">{offer === 'rent' ? 'Location' : 'Vente'}</Pill>
}

export function VehicleStatusBadges({ vehicle, offer }: { vehicle: Vehicle; offer?: OfferType }) {
  if (offer === 'rent') return <RentStatusBadge status={vehicle.rent_status} />
  if (offer === 'sale') return <StatusBadge status={vehicle.status} />
  return (
    <div className="flex flex-wrap gap-1.5">
      {vehicle.for_sale ? <StatusBadge status={vehicle.status} /> : null}
      {vehicle.for_rent ? <RentStatusBadge status={vehicle.rent_status} /> : null}
    </div>
  )
}
