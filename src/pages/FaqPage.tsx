import { useState } from 'react'
import { Seo } from '../components/seo/Seo'
import { PageHero } from '../components/layout/PageHero'
import { faqs } from '../data/content'

export function FaqPage() {
  const [open, setOpen] = useState(0)

  return (
    <>
      <Seo title="FAQ | Ivoire Motors" description="Questions fréquentes sur la vente, la location et l’absence de paiement en ligne." path="/faq" />
      <PageHero kicker="FAQ" title="Les réponses, sans détour." text="Vente, location, disponibilités et confirmation : l’essentiel avant de nous écrire." />
      <section className="container-page max-w-3xl py-12">
        <div className="divide-y divide-black/10 border-y border-black/10">
          {faqs.map((item, index) => {
            const active = open === index
            return (
              <div key={item.question}>
                <button type="button" className="flex min-h-14 w-full items-center justify-between gap-3 py-4 text-left md:gap-6 md:py-5" onClick={() => setOpen(active ? -1 : index)} aria-expanded={active}>
                  <span className="font-display text-xl leading-snug break-words md:text-3xl md:leading-none">{item.question}</span>
                  <span className="text-gold">{active ? '–' : '+'}</span>
                </button>
                {active ? <p className="pb-5 leading-7 text-muted">{item.answer}</p> : null}
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
