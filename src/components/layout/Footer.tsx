import { Link } from 'react-router-dom'
import { company } from '../../data/company'
import { generalInquiryMessage, telUrl, whatsappUrl } from '../../lib/whatsapp'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="bg-charcoal text-ivory">
      <div className="container-page grid gap-8 py-10 md:grid-cols-2 md:gap-12 md:py-16 lg:grid-cols-4">
        <div>
          <Logo size="lg" />
          <p className="mt-6 max-w-xs text-sm leading-7 text-ivory/70">{company.description}</p>
        </div>
        <div>
          <h2 className="text-xs tracking-[0.2em] text-gold uppercase">Navigation</h2>
          <ul className="mt-4 grid gap-1 text-sm text-ivory/80">
            <li><Link to="/" className="inline-flex min-h-11 items-center hover:text-gold">Accueil</Link></li>
            <li><Link to="/acheter" className="inline-flex min-h-11 items-center hover:text-gold">Acheter une voiture</Link></li>
            <li><Link to="/louer" className="inline-flex min-h-11 items-center hover:text-gold">Louer une voiture</Link></li>
            <li><Link to="/a-propos" className="inline-flex min-h-11 items-center hover:text-gold">À propos</Link></li>
            <li><Link to="/contact" className="inline-flex min-h-11 items-center hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs tracking-[0.2em] text-gold uppercase">Informations</h2>
          <ul className="mt-4 grid gap-1 text-sm text-ivory/80">
            <li><Link to="/faq" className="inline-flex min-h-11 items-center hover:text-gold">FAQ</Link></li>
            <li><Link to="/conditions-location" className="inline-flex min-h-11 items-center hover:text-gold">Conditions de location</Link></li>
            <li><Link to="/confidentialite" className="inline-flex min-h-11 items-center hover:text-gold">Politique de confidentialité</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xs tracking-[0.2em] text-gold uppercase">Showroom</h2>
          <ul className="mt-4 grid gap-1 text-sm leading-6 text-ivory/80">
            <li className="py-2">{company.address}</li>
            <li><a href={telUrl()} className="inline-flex min-h-11 items-center hover:text-gold">{company.phoneDisplay}</a></li>
            <li><a href={whatsappUrl(generalInquiryMessage())} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-gold">WhatsApp {company.whatsappDisplay}</a></li>
            <li><a href={`mailto:${company.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold">{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs tracking-wide text-ivory/50 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
          <p>Vente et location — confirmation directe, sans paiement en ligne.</p>
        </div>
      </div>
    </footer>
  )
}
