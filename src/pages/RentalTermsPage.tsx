import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { rentalTerms } from '../data/content'

export function RentalTermsPage() {
  return (
    <>
      <Seo title="Conditions de location | Ivoire Motors" description="Conditions de demande de location : estimation, confirmation et règlement direct." path="/conditions-location" />
      <PageHero kicker="Location" title="Conditions générales de location." text="La plateforme enregistre une demande. Elle ne conclut pas le contrat et n’encaisse aucun paiement." />
      <section className="container-page max-w-3xl space-y-8 py-12">
        {rentalTerms.map((item) => (
          <article key={item.title}>
            <h2 className="font-display text-2xl md:text-3xl">{item.title}</h2>
            <p className="mt-3 leading-7 text-muted">{item.text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
