import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { Car, LayoutDashboard, LogOut, MessageSquare, Quote, CalendarCheck } from 'lucide-react'
import { Logo } from '../../components/layout/Logo'
import { useApp } from '../../hooks/useApp'
import { cn } from '../../lib/format'

const links = [
  { to: '/admin', label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/admin/vehicules', label: 'Véhicules', icon: Car, end: false },
  { to: '/admin/reservations', label: 'Réservations', icon: CalendarCheck, end: false },
  { to: '/admin/demandes', label: 'Demandes', icon: MessageSquare, end: false },
  { to: '/admin/temoignages', label: 'Témoignages', icon: Quote, end: false },
]

export function AdminLayout() {
  const { session, loading, logout } = useApp()

  if (loading) {
    return <div className="flex min-h-svh items-center justify-center bg-ivory text-muted">Chargement…</div>
  }

  if (!session) return <Navigate to="/admin/login" replace />

  return (
    <div className="min-h-svh bg-ivory">
      <header className="border-b border-white/10 bg-ink">
        <div className="mx-auto flex h-20 w-[min(1180px,calc(100%-2rem))] items-center justify-between">
          <Logo />
          <div className="flex items-center gap-3">
            <span className="hidden text-sm text-ivory/60 sm:inline">{session.email}</span>
            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-sm text-ivory"
            >
              <LogOut size={16} />
              Déconnexion
            </button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid w-[min(1180px,calc(100%-2rem))] gap-6 py-8 lg:grid-cols-[230px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium whitespace-nowrap',
                  isActive ? 'bg-ink text-ivory' : 'bg-white text-muted hover:text-ink',
                )
              }
            >
              <link.icon size={16} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
