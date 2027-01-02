import { ShieldCheck, Sparkles, Timer, Headset } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Seo } from '../components/seo/Seo'
import { QuickSearch } from '../components/vehicles/QuickSearch'
import { VehicleCard } from '../components/vehicles/VehicleCard'
import { ButtonAnchor, ButtonLink } from '../components/ui/Button'
import { advantages } from '../data/content'
import { company } from '../data/company'
import { useApp } from '../hooks/useApp'
import { generalInquiryMessage, whatsappUrl } from '../lib/whatsapp'
import type { OfferType, Vehicle } from '../types'

const icons = [Sparkles, ShieldCheck, Timer, Headset]
const heroPoster = '/hero/accueil.jpg?v=car'
const heroVideo = '/hero/accueil.mp4?v=car'
const saleImage = '/vehicles/mercedes-benz-gle-450-2022.jpg'
const rentImage = '/vehicles/toyota-rav4-hybride-2022.jpg'

function cardOffer(vehicle: Vehicle): OfferType {
  if (vehicle.for_sale) return 'sale'
  return 'rent'
}

function HeroMedia() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    const video = videoRef.current
    if (!video || reduceMotion) return
    video.muted = true
    void video.play().catch(() => undefined)
  }, [reduceMotion])

  if (reduceMotion) {
    return (
      <img
        src={heroPoster}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center brightness-110 contrast-105 saturate-125"
      />
    )
  }

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover object-center brightness-110 contrast-105 saturate-125"
      autoPlay
      muted
      loop
      playsInline
      poster={heroPoster}
      preload="auto"
      aria-hidden="true"
    >
      <source src={heroVideo} type="video/mp4" />
    </video>
  )
}

export function HomePage() {
  const { vehicles, testimonials, loading, error } = useApp()
  const popular = [...vehicles]
    .filter((vehicle) => vehicle.for_sale || vehicle.for_rent)
    .sort((a, b) => Number(b.featured) - Number(a.featured) || b.created_at.localeCompare(a.created_at))
    .slice(0, 6)
  const published = testimonials.filter((item) => item.published).slice(0, 3)

  return (
    <>
      <Seo
        title="Ivoire Motors | Vente et location de véhicules"
        description="Découvrez une sélection exclusive de véhicules à vendre et à louer à Abidjan. Prix en FCFA, réservation sans paiement en ligne."
        path="/"
        image={`${company.siteUrl}${heroPoster}`}
      />

      <section className="relative min-h-[100svh] bg-ivory text-ink">
        <HeroMedia />
        <div className="relative container-page flex min-h-[100svh] flex-col justify-end pt-[calc(4.5rem+env(safe-area-inset-top))] pb-[calc(6rem+env(safe-area-inset-bottom))] lg:pt-28 lg:pb-14">
          <div className="rise max-w-3xl">
            {/* <p className="text-[11px] tracking-[0.2em] text-gold-deep uppercase md:text-xs md:tracking-[0.28em]">Ivoire Motors · Abidjan</p>
            <h1 className="mt-3 font-display text-[1.85rem] leading-[1.02] font-medium text-ink md:mt-5 md:text-5xl lg:text-7xl">
              Votre prochaine voiture vous attend.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-ink md:mt-6 md:text-lg md:leading-7">
              Découvrez une sélection exclusive de véhicules à vendre et à louer, adaptée à toutes vos envies.
            </p> */}
            <div className="mt-5 grid gap-2 sm:flex sm:flex-wrap md:mt-8 md:gap-3">
              <ButtonLink to="/acheter" size="md" className="w-full sm:w-auto md:h-12 md:px-6 md:text-[15px]">Découvrir nos véhicules</ButtonLink>
              <ButtonLink to="/louer" size="md" variant="secondary" className="w-full sm:w-auto md:h-12 md:px-6 md:text-[15px]">Louer une voiture</ButtonLink>
            </div>
          </div>
          <div className="mt-4 min-w-0 md:mt-12">
            <QuickSearch vehicles={vehicles} />
          </div>
        </div>
      </section>

      <section className="container-page py-12 md:py-28">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end md:gap-6">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-gold uppercase md:text-xs md:tracking-[0.22em]">Sélection</p>
            <h2 className="mt-2 font-display text-[1.85rem] leading-none md:mt-3 md:text-5xl">Véhicules populaires</h2>
          </div>
          <Link to="/acheter" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-wide underline decoration-gold underline-offset-4">
            Voir toute la collection
          </Link>
        </div>
        {loading ? <p className="mt-10 text-muted">Chargement de la collection…</p> : null}
        {!loading && error ? <p className="mt-10 text-muted">{error}</p> : null}
        {!loading && !error && popular.length === 0 ? <p className="mt-10 text-muted">La collection sera bientôt disponible.</p> : null}
        <div className="mt-6 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
          {popular.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} offer={cardOffer(vehicle)} />
          ))}
        </div>
      </section>

      <section className="bg-white">
        <div className="grid lg:grid-cols-2">
          <article className="relative min-h-[280px] md:min-h-[420px]">
            <img src={saleImage} alt="Berline de prestige à vendre" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-ink/55" />
            <div className="relative flex h-full flex-col justify-end p-5 text-ivory md:p-12">
              <p className="text-[11px] tracking-[0.18em] text-gold uppercase md:text-xs md:tracking-[0.22em]">Vente</p>
              <h2 className="mt-2 max-w-md font-display text-[1.85rem] leading-none md:mt-3 md:text-5xl">Acheter votre prochaine voiture.</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-ivory/80 md:mt-4 md:leading-7">Des véhicules récents, présentés avec leur prix en FCFA et leurs caractéristiques.</p>
              <ButtonLink to="/acheter" className="mt-5 w-full sm:w-fit md:mt-8">Découvrir la vente</ButtonLink>
            </div>
          </article>
          <article className="relative min-h-[280px] md:min-h-[420px]">
            <img src={rentImage} alt="Véhicule disponible à la location" className="absolute inset-0 h-full w-full object-cover" />
            <div className="absolute inset-0 bg-charcoal/55" />
            <div className="relative flex h-full flex-col justify-end p-5 text-ivory md:p-12">
              <p className="text-[11px] tracking-[0.18em] text-gold uppercase md:text-xs md:tracking-[0.22em]">Location</p>
              <h2 className="mt-2 max-w-md font-display text-[1.85rem] leading-none md:mt-3 md:text-5xl">Louer une voiture en toute simplicité.</h2>
              <p className="mt-3 max-w-md text-sm leading-6 text-ivory/80 md:mt-4 md:leading-7">Choisissez vos dates, recevez une estimation, puis attendez notre confirmation.</p>
              <ButtonLink to="/louer" className="mt-5 w-full sm:w-fit md:mt-8">Voir les locations</ButtonLink>
            </div>
          </article>
        </div>
      </section>

      <section className="container-page py-12 md:py-28">
        <p className="text-[11px] tracking-[0.18em] text-gold uppercase md:text-xs md:tracking-[0.22em]">L’expérience</p>
        <h2 className="mt-2 max-w-xl font-display text-[1.85rem] leading-none md:mt-3 md:text-5xl">Un accompagnement à la hauteur du véhicule.</h2>
        <div className="mt-6 grid gap-px bg-black/10 md:mt-12 md:grid-cols-2 xl:grid-cols-4">
          {advantages.map((item, index) => {
            const Icon = icons[index] ?? Sparkles
            return (
              <article key={item.title} className="bg-ivory p-5 md:p-7">
                <Icon className="text-gold" size={20} />
                <h3 className="mt-4 font-display text-2xl leading-none md:mt-6 md:text-3xl">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted md:mt-4 md:leading-7">{item.text}</p>
              </article>
            )
          })}
        </div>
      </section>

      <section className="bg-ink py-12 text-ivory md:py-28">
        <div className="container-page">
          <p className="text-[11px] tracking-[0.18em] text-gold uppercase md:text-xs md:tracking-[0.22em]">Témoignages</p>
          <h2 className="mt-2 font-display text-[1.85rem] leading-none md:mt-3 md:text-5xl">Ils ont pris la route avec nous.</h2>
          <div className="mt-6 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-3">
            {published.map((item) => (
              <blockquote key={item.id} className="border border-white/10 p-5 md:p-7">
                <p className="font-display text-xl leading-snug md:text-2xl">“{item.quote}”</p>
                <footer className="mt-6 text-sm text-ivory/60">{item.author} · {item.city}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-12 md:py-28">
        <div className="bg-charcoal px-5 py-10 text-center text-ivory md:px-16 md:py-14">
          <h2 className="font-display text-[1.85rem] md:text-6xl">Prêt à prendre la route ?</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ivory/70 md:mt-4 md:leading-7">
            Écrivez-nous sur WhatsApp. Un conseiller {company.name} vous répond pour la vente ou la location.
          </p>
          <ButtonAnchor href={whatsappUrl(generalInquiryMessage())} target="_blank" rel="noreferrer" size="md" className="mt-6 w-full sm:w-auto md:mt-8 md:h-12 md:px-6 md:text-[15px]">
            Contacter sur WhatsApp
          </ButtonAnchor>
        </div>
      </section>
    </>
  )
}
