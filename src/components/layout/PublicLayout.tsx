import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'
import { MobileBottomNav } from './MobileBottomNav'
import { WhatsAppFloat } from './WhatsAppFloat'

export function PublicLayout() {
  const location = useLocation()
  const home = location.pathname === '/'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location.pathname])

  return (
    <div className="flex min-h-svh min-w-0 flex-col bg-ivory pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
      <Header />
      <main className={home ? 'min-w-0 flex-1' : 'min-w-0 flex-1 pt-[calc(3.5rem+env(safe-area-inset-top))] lg:pt-20'}>
        <Outlet />
      </main>
      <Footer />
      <WhatsAppFloat key={location.pathname} />
      <MobileBottomNav />
    </div>
  )
}
