import type { Testimonial } from '../types'

export const advantages = [
  {
    title: 'Véhicules soigneusement sélectionnés',
    text: 'Chaque voiture est contrôlée et présentée avec ses photos, son kilométrage et son tarif.',
  },
  {
    title: 'Accompagnement personnalisé',
    text: 'Un conseiller vous oriente selon votre usage, à l’achat comme à la location.',
  },
  {
    title: 'Processus simple et rapide',
    text: 'Vous choisissez, vous demandez, nous confirmons. Sans paiement en ligne.',
  },
  {
    title: 'Service client disponible',
    text: 'WhatsApp, téléphone ou formulaire : une réponse directe de l’équipe à Abidjan.',
  },
] as const

export const defaultTestimonials: Testimonial[] = [
  {
    id: 'tm-amina',
    author: 'Amina K.',
    city: 'Cocody',
    quote: 'La GLE était exactement comme sur les photos. L’échange s’est fait au showroom, sans surprise.',
    published: true,
  },
  {
    id: 'tm-jean',
    author: 'Jean-Marc T.',
    city: 'Marcory',
    quote: 'Location d’un Prado pour un déplacement à Yamoussoukro. Demande le matin, confirmation le jour même.',
    published: true,
  },
  {
    id: 'tm-sarah',
    author: 'Sarah B.',
    city: 'Riviera',
    quote: 'Conseil clair sur le budget et le kilométrage. J’ai réservé la visite par WhatsApp en quelques minutes.',
    published: true,
  },
]

export const faqs = [
  {
    question: 'Puis-je payer en ligne ?',
    answer:
      'Non. Ivoire Motors ne prend aucun paiement sur le site. L’achat, la caution et le règlement de la location se font directement avec l’entreprise.',
  },
  {
    question: 'Comment réserver une location ?',
    answer:
      'Choisissez un véhicule, indiquez vos dates et envoyez la demande. Elle reste en attente jusqu’à confirmation par notre équipe.',
  },
  {
    question: 'Le tarif affiché est-il le prix final ?',
    answer:
      'Le prix de vente et le tarif journalier sont indiqués en FCFA. L’estimation de location dépend du nombre de jours. Les conditions définitives sont confirmées avec vous.',
  },
  {
    question: 'Un véhicule marqué Loué ou Vendu est-il encore visible ?',
    answer:
      'Oui, pour la transparence. Il n’est simplement plus disponible pour une nouvelle demande sur ce service.',
  },
  {
    question: 'Où voir le véhicule ?',
    answer:
      'Au showroom, Boulevard Latrille à Cocody. Prenez rendez-vous par téléphone ou WhatsApp avant de vous déplacer.',
  },
] as const

export const rentalTerms = [
  {
    title: 'Demande et confirmation',
    text: 'Le formulaire constitue une demande de réservation. Le véhicule n’est retenu qu’après confirmation écrite ou téléphonique d’Ivoire Motors.',
  },
  {
    title: 'Durée et estimation',
    text: 'L’estimation affichée multiplie le tarif journalier par le nombre de jours demandés. Elle ne vaut pas facture. Le montant définitif est confirmé avant la remise des clés.',
  },
  {
    title: 'Règlement',
    text: 'Aucun paiement n’est encaissé sur la plateforme. Le règlement et l’éventuelle caution se font directement auprès de l’entreprise.',
  },
  {
    title: 'Disponibilité',
    text: 'Un véhicule indiqué Loué ne peut pas faire l’objet d’une nouvelle location tant qu’il n’est pas remis à disposition.',
  },
  {
    title: 'Utilisation',
    text: 'Le locataire conduit le véhicule avec un permis en cours de validité et le restitue dans l’état décrit lors de la remise.',
  },
  {
    title: 'Annulation',
    text: 'Une demande non confirmée peut être annulée sans frais en ligne. Après confirmation, les conditions d’annulation sont précisées par l’entreprise.',
  },
] as const

export const privacySections = [
  {
    title: 'Données collectées',
    text: 'Le formulaire recueille votre nom, votre téléphone, et éventuellement votre e-mail, le véhicule concerné, vos dates de location et votre message.',
  },
  {
    title: 'Utilisation',
    text: 'Ces informations servent uniquement à répondre à votre demande d’achat, de location ou de contact. Elles ne sont pas vendues.',
  },
  {
    title: 'Conservation',
    text: 'Les demandes sont conservées dans l’espace d’administration le temps du suivi commercial, puis peuvent être clôturées.',
  },
  {
    title: 'Vos droits',
    text: 'Pour consulter, corriger ou supprimer vos informations, écrivez à contact@ivoiremotors.ci ou appelez le showroom.',
  },
] as const
