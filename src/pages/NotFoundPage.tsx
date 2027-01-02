import { Seo } from '../components/seo/Seo'
import { ButtonLink } from '../components/ui/Button'

export function NotFoundPage() {
  return (
    <div className="container-page py-12 md:py-24">
      <Seo title="Page introuvable | Ivoire Motors" description="Cette page n’existe pas." noIndex />
      <p className="text-xs tracking-[0.22em] text-gold uppercase">404</p>
      <h1 className="mt-4 font-display text-[1.85rem] md:text-6xl">Cette page n’est plus sur la route.</h1>
      <ButtonLink to="/" className="mt-8 w-full sm:w-fit">Retour à l’accueil</ButtonLink>
    </div>
  )
}
