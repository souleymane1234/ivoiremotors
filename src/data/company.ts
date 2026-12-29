export const company = {
  name: 'Ivoire Motors',
  legalName: 'Ivoire Motors SARL',
  tagline: 'Vente et location de véhicules à Abidjan',
  description:
    'Ivoire Motors propose la vente et la location de véhicules d’occasion et récents, contrôlés et présentés avec transparence. Nous accompagnons chaque client jusqu’à la remise des clés.',
  phone: '+2252722000000',
  phoneDisplay: '+225 27 22 00 00 00',
  whatsapp: '2250700000000',
  whatsappDisplay: '+225 07 00 00 00 00',
  email: 'contact@ivoiremotors.ci',
  address: 'Boulevard Latrille, Cocody, Abidjan, Côte d’Ivoire',
  hours: [
    { days: 'Lundi – Vendredi', time: '08h00 – 18h30' },
    { days: 'Samedi', time: '09h00 – 16h00' },
    { days: 'Dimanche', time: 'Fermé' },
  ],
  socials: {
    facebook: 'https://www.facebook.com',
    instagram: 'https://www.instagram.com',
    tiktok: 'https://www.tiktok.com',
  },
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://ivoiremotors.ci',
} as const

export const DEMO_ADMIN_EMAIL = 'admin@ivoiremotors.ci'
export const DEMO_ADMIN_PASSWORD = 'IvoireMotors2026!'
