import { Link } from 'react-router-dom'
import { cn } from '../../lib/format'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center" aria-label="Ivoire Motors — Accueil">
      <img
        src="/logo.png"
        alt="Ivoire Motors — Vente et location"
        className={cn('w-auto object-contain', size === 'lg' ? 'h-20' : 'h-12 lg:h-16')}
      />
    </Link>
  )
}
