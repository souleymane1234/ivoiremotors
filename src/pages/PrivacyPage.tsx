import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { privacySections } from '../data/content'

export function PrivacyPage() {
  return (
    <>
      <Seo title="Confidentialité | Ivoire Motors" description="Politique de confidentialité d’Ivoire Motors." path="/confidentialite" />
      <PageHero kicker="Confidentialité" title="Vos informations restent liées à votre demande." text="Nous collectons uniquement ce qui permet de vous répondre." />
      <section className="container-page max-w-3xl space-y-8 py-12">
        {privacySections.map((item) => (
          <article key={item.title}>
            <h2 className="font-display text-2xl md:text-3xl">{item.title}</h2>
            <p className="mt-3 leading-7 text-muted">{item.text}</p>
          </article>
        ))}
      </section>
    </>
  )
}
