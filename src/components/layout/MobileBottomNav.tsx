import { Car, House, Info, KeyRound, Phone } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { cn } from '../../lib/format'

const items = [
  { to: '/', label: 'Accueil', icon: House },
  { to: '/acheter', label: 'Acheter', icon: Car },
  { to: '/louer', label: 'Louer', icon: KeyRound },
  { to: '/a-propos', label: 'À propos', icon: Info },
  { to: '/contact', label: 'Contact', icon: Phone },
]

function isActive(pathname: string, to: string) {
  if (to === '/') return pathname === '/'
  if (to === '/acheter') {
    return pathname === '/acheter' || pathname === '/vente' || pathname === '/vehicules' || pathname.startsWith('/vehicules/')
  }
  if (to === '/louer') {
    return pathname === '/louer' || pathname === '/location' || pathname.startsWith('/reservation')
  }
  return pathname === to || pathname.startsWith(`${to}/`)
}

export function MobileBottomNav() {
  const { pathname } = useLocation()

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
      aria-label="Navigation mobile"
    >
      <ul className="grid grid-cols-5">
        {items.map((item) => {
          const Icon = item.icon
          const active = isActive(pathname, item.to)
          return (
            <li key={item.to}>
              <Link
                to={item.to}
                className={cn(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-semibold tracking-wide',
                  active ? 'text-gold-deep' : 'text-muted',
                )}
                aria-current={active ? 'page' : undefined}
              >
                <Icon size={18} strokeWidth={active ? 2.2 : 1.8} />
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
