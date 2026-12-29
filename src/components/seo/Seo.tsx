import { Helmet } from 'react-helmet-async'
import { company } from '../../data/company'

interface SeoProps {
  title: string
  description: string
  path?: string
  image?: string
  noIndex?: boolean
}

export function Seo({ title, description, path = '/', image, noIndex = false }: SeoProps) {
  const url = `${company.siteUrl}${path}`
  const ogImage = image || `${company.siteUrl}/logo.png`

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noIndex ? <meta name="robots" content="noindex,nofollow" /> : <meta name="robots" content="index,follow" />}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:locale" content="fr_CI" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  )
}
