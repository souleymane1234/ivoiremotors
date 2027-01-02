import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { ButtonLink } from '../components/ui/Button'
import { company } from '../data/company'

export function AboutPage() {
  return (
    <>
      <Seo title="À propos | Ivoire Motors" description="Ivoire Motors, showroom de vente et location de véhicules à Cocody, Abidjan." path="/a-propos" />
      <PageHero
        kicker="La maison"
        title="Une sélection, un showroom, un interlocuteur."
        text={company.description}
      />
      <section className="container-page grid gap-6 py-10 md:gap-10 md:py-16 lg:grid-cols-2">
        <img
          src="/vehicles/bmw-x5-xdrive40i-2021.jpg"
          alt="Véhicule présenté en showroom"
          className="h-full min-h-52 w-full object-cover md:min-h-80"
        />
        <div className="flex flex-col justify-center">
          <h2 className="font-display text-[1.85rem] leading-none md:text-5xl">À Abidjan, pour l’achat comme pour quelques jours.</h2>
          <p className="mt-4 text-sm leading-7 text-charcoal md:mt-6 md:text-base md:leading-8">
            Ivoire Motors présente des véhicules récents et d’occasion contrôlés. Chaque fiche indique le prix de vente ou le tarif journalier, les photos et la disponibilité. La suite se passe avec l’équipe, au téléphone, sur WhatsApp ou au showroom.
          </p>
          <p className="mt-4 leading-8 text-muted">{company.address}</p>
          <div className="mt-6 grid gap-2 sm:flex sm:flex-wrap md:mt-8 md:gap-3">
            <ButtonLink to="/acheter" className="w-full sm:w-auto">Voir la vente</ButtonLink>
            <ButtonLink to="/louer" variant="ghost" className="w-full sm:w-auto">Voir la location</ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
