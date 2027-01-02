import { MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { cn } from '../../lib/format'
import { generalInquiryMessage, whatsappUrl } from '../../lib/whatsapp'

function heroPassed() {
  return window.scrollY > window.innerHeight * 0.55
}

export function WhatsAppFloat() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [pastHero, setPastHero] = useState(() => heroPassed())

  useEffect(() => {
    const onScroll = () => setPastHero(heroPassed())
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href={whatsappUrl(generalInquiryMessage())}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'fixed right-3 bottom-[calc(5rem+env(safe-area-inset-bottom))] z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition hover:scale-105 lg:right-4 lg:bottom-4 lg:h-14 lg:w-14',
        home && !pastHero && 'max-lg:hidden',
      )}
      aria-label="Contacter Ivoire Motors sur WhatsApp"
    >
      <MessageCircle size={20} />
    </a>
  )
}
