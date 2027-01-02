import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { Car, LayoutDashboard, LogOut, MessageSquare, Quote, CalendarCheck } from 'lucide-react'
import { Logo } from '../../components/layout/Logo'
import { useApp } from '../../hooks/useApp'
import { cn } from '../../lib/format'

const links = [
  { to: '/admin', label: 'Tableau de bord', short: 'Accueil', icon: LayoutDashboard, end: true },
  { to: '/admin/vehicules', label: 'Véhicules', short: 'Véhicules', icon: Car, end: false },
  { to: '/admin/reservations', label: 'Réservations', short: 'Réserv.', icon: CalendarCheck, end: false },
  { to: '/admin/demandes', label: 'Demandes', short: 'Demandes', icon: MessageSquare, end: false },
  { to: '/admin/temoignages', label: 'Témoignages', short: 'Avis', icon: Quote, end: false },
]

export function AdminLayout() {
  const { session, loading, logout } = useApp()

  if (loading) {
    return <div className="flex min-h-svh items-center justify-center bg-ivory text-muted">Chargement…</div>
  }

  if (!session) return <Navigate to="/admin/login" replace />

  return (
    <div className="min-h-svh bg-ivory pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
      <header className="border-b border-white/10 bg-ink pt-[env(safe-area-inset-top)]">
        <div className="mx-auto flex h-14 w-[min(1180px,calc(100%-1.5rem))] items-center justify-between gap-3 md:h-20 md:w-[min(1180px,calc(100%-2rem))]">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden max-w-48 truncate text-sm text-ivory/60 sm:inline">{session.email}</span>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-11 items-center gap-2 border border-white/15 px-3 text-sm text-ivory"
              aria-label="Déconnexion"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid w-[min(1180px,calc(100%-1.5rem))] min-w-0 gap-4 py-5 md:w-[min(1180px,calc(100%-2rem))] md:gap-6 md:py-8 lg:grid-cols-[230px_minmax(0,1fr)]">
        <nav className="hidden gap-2 lg:flex lg:flex-col" aria-label="Navigation administration">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'inline-flex min-h-11 items-center gap-2 px-3 text-sm font-medium whitespace-nowrap',
                  isActive ? 'bg-ink text-ivory' : 'bg-white text-muted hover:text-ink',
                )
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
      <nav
        className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
        aria-label="Navigation administration mobile"
      >
        <ul className="grid grid-cols-5">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  cn(
                    'flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[10px] font-semibold tracking-wide',
                    isActive ? 'text-gold-deep' : 'text-muted',
                  )
                }
              >
                <link.icon size={18} />
                {link.short}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
