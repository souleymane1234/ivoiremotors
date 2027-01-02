import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { cn } from '../../lib/format'
import { ButtonLink } from '../ui/Button'
import { Logo } from './Logo'

const links = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/acheter', label: 'Acheter une voiture' },
  { to: '/louer', label: 'Louer une voiture' },
  { to: '/a-propos', label: 'À propos' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const solid = !home || scrolled
  const overHero = home && !solid

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition duration-300',
        solid ? 'border-b border-white/10 bg-ink/95 backdrop-blur' : 'bg-transparent',
      )}
    >
      <div className="container-page flex h-14 items-center justify-between gap-3 lg:h-20">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                cn(
                  'text-sm tracking-wide transition hover:text-gold',
                  overHero ? 'text-ink/75' : 'text-ivory/75',
                  isActive && 'text-gold',
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink to="/contact" size="md">Nous contacter</ButtonLink>
        </div>
      </div>
    </header>
  )
}
