import { Link } from 'react-router-dom'
import { cn } from '../../lib/format'

export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  return (
    <Link to="/" className="inline-flex shrink-0 items-center" aria-label="Ivoire Motors — Accueil">
      <img
        src="/logo.png"
        alt="Ivoire Motors — Vente et location"
        className={cn('w-auto max-w-[46vw] object-contain sm:max-w-none', size === 'lg' ? 'h-16 sm:h-20' : 'h-11 sm:h-12 lg:h-16')}
      />
    </Link>
  )
}
