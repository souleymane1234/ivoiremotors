import 'dotenv/config';
import bcrypt from 'bcrypt';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { mysqlConnectionUrl } from '../src/prisma/database-url.js';

const adapter = new PrismaMariaDb(mysqlConnectionUrl(process.env.DATABASE_URL!));
const prisma = new PrismaClient({ adapter });

function images(vehicleId: string, photos: Array<[string, string]>) {
  return photos.map(([src, alt], index) => ({
    id: `${vehicleId}-img-${index}`,
    url: src.startsWith('/') || src.startsWith('http') ? src : `https://images.unsplash.com/${src}`,
    alt,
    sortOrder: index,
    isPrimary: index === 0,
  }));
}

const vehicles = [
  {
    id: 'veh-prado-2021',
    slug: 'toyota-land-cruiser-prado-2021',
    brand: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2021,
    price: 32500000,
    mileage: 45000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    color: 'Blanc nacré',
    bodyType: 'SUV',
    doors: 5,
    seats: 7,
    condition: 'Excellent',
    status: 'available' as const,
    featured: true,
    videoUrl: 'https://www.youtube.com/watch?v=x2CDN2w4aDE',
    description:
      'Toyota Land Cruiser Prado 2021 en excellent état, entretenu avec suivi complet. Habitacle soigné, climatisation bi-zone, caméra de recul et sellerie cuir.',
    equipment: ['Sellerie cuir', 'Caméra de recul', 'Climatisation bi-zone', '4x4 permanent'],
    images: images('veh-prado-2021', [
      ['/vehicles/toyota-land-cruiser-prado-2021.jpg', 'Toyota Land Cruiser Prado blanc, vue avant'],
      ['/vehicles/toyota-land-cruiser-prado-2021-2.jpg', 'Toyota Land Cruiser Prado, habitacle'],
      ['/vehicles/toyota-land-cruiser-prado-2021-3.jpg', 'Toyota Land Cruiser Prado blanc, vue arrière'],
    ])
  },
  {
    id: 'veh-gle-2022',
    slug: 'mercedes-benz-gle-450-2022',
    brand: 'Mercedes-Benz',
    model: 'GLE 450',
    year: 2022,
    price: 48900000,
    mileage: 28000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Noir obsidienne',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: true,
    description:
      'Mercedes-Benz GLE 450 de 2022, faible kilométrage et présentation irréprochable. Motorisation souple et intérieur premium.',
    equipment: ['Toit panoramique', 'Caméra 360°', 'Hayon électrique', 'Pack AMG Line'],
    images: images('veh-gle-2022', [
      ['/vehicles/mercedes-benz-gle-450-2022.jpg', 'Mercedes-Benz GLE blanc, vue avant'],
      ['/vehicles/mercedes-benz-gle-450-2022-2.jpg', 'Mercedes-Benz GLE, vue arrière'],
      ['/vehicles/mercedes-benz-gle-450-2022-3.jpg', 'Mercedes-Benz GLE, habitacle'],
      ['/vehicles/mercedes-benz-gle-450-2022-4.jpg', 'Mercedes-Benz GLE 450, vue arrière trois-quarts'],
    ])
  },
  {
    id: 'veh-x5-2021',
    slug: 'bmw-x5-xdrive40i-2021',
    brand: 'BMW',
    model: 'X5 xDrive40i',
    year: 2021,
    price: 39500000,
    mileage: 36000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Gris minéral',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Très bon',
    status: 'available' as const,
    featured: true,
    description:
      'BMW X5 xDrive40i 2021, équilibre parfait entre dynamisme et confort. Transmission intégrale et habitacle spacieux.',
    equipment: ['Transmission xDrive', 'Affichage tête haute', 'Sièges sport cuir', 'Jantes 20"'],
    images: images('veh-x5-2021', [
      ['/vehicles/bmw-x5-xdrive40i-2021.jpg', 'BMW X5 bleu, vue avant'],
      ['/vehicles/bmw-x5-xdrive40i-2021-2.jpg', 'BMW X5, vue arrière'],
      ['/vehicles/bmw-x5-xdrive40i-2021-3.jpg', 'BMW X5 blanc, vue avant trois-quarts'],
    ])
  },
  {
    id: 'veh-rr-2020',
    slug: 'range-rover-sport-2020',
    brand: 'Land Rover',
    model: 'Range Rover Sport',
    year: 2020,
    price: 42000000,
    mileage: 52000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    color: 'Gris Santorini',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Très bon',
    status: 'available' as const,
    featured: false,
    description: 'Range Rover Sport 2020, présence élégante et confort de voyage.',
    equipment: ['Suspension pneumatique', 'Sellerie cuir', 'Toit panoramique', 'Terrain Response'],
    images: images('veh-rr-2020', [
      ['/vehicles/range-rover-sport-2020.jpg', 'Range Rover Sport, vue avant'],
      ['/vehicles/range-rover-sport-2020-2.jpg', 'Range Rover Sport, vue arrière'],
      ['/vehicles/range-rover-sport-2020-3.jpg', 'Range Rover Sport, habitacle'],
      ['/vehicles/range-rover-sport-2020-4.jpg', 'Range Rover Sport, vue arrière trois-quarts'],
    ])
  },
  {
    id: 'veh-rav4-2022',
    slug: 'toyota-rav4-hybride-2022',
    brand: 'Toyota',
    model: 'RAV4 Hybride',
    year: 2022,
    price: 16800000,
    mileage: 31000,
    fuel: 'Hybride',
    transmission: 'Automatique',
    color: 'Bleu nuit',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: false,
    description: 'Toyota RAV4 Hybride 2022, consommation maîtrisée et fiabilité reconnue.',
    equipment: ['Motorisation hybride', 'Caméra de recul', 'Régulateur adaptatif'],
    images: images('veh-rav4-2022', [
      ['/vehicles/toyota-rav4-hybride-2022.jpg', 'Toyota RAV4 Hybride, vue avant'],
      ['/vehicles/toyota-rav4-hybride-2022-2.jpg', 'Toyota RAV4, vue arrière'],
      ['/vehicles/toyota-rav4-hybride-2022-3.jpg', 'Toyota RAV4 Hybride, vue latérale'],
      ['/vehicles/toyota-rav4-hybride-2022-4.jpg', 'Toyota RAV4 Hybride, vue arrière trois-quarts'],
    ])
  },
  {
    id: 'veh-tucson-2023',
    slug: 'hyundai-tucson-2023',
    brand: 'Hyundai',
    model: 'Tucson',
    year: 2023,
    price: 18200000,
    mileage: 18000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Blanc polaire',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: false,
    description: 'Hyundai Tucson 2023, très faible kilométrage et design contemporain.',
    equipment: ['Écran tactile 10"', 'Caméra de recul', 'Chargeur induction'],
    images: images('veh-tucson-2023', [
      ['/vehicles/hyundai-tucson-2023.jpg', 'Hyundai Tucson, vue avant'],
      ['/vehicles/hyundai-tucson-2023-2.jpg', 'Hyundai Tucson, vue arrière'],
      ['/vehicles/hyundai-tucson-2023-3.jpg', 'Hyundai Tucson, habitacle'],
      ['/vehicles/hyundai-tucson-2023-4.jpg', 'Hyundai Tucson blanc, vue avant trois-quarts'],
    ])
  },
  {
    id: 'veh-corolla-2020',
    slug: 'toyota-corolla-2020',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2020,
    price: 8900000,
    mileage: 62000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Gris argent',
    bodyType: 'Berline',
    doors: 4,
    seats: 5,
    condition: 'Très bon',
    status: 'available' as const,
    featured: false,
    description: 'Toyota Corolla 2020, berline fiable et économique.',
    equipment: ['Climatisation', 'Bluetooth', 'Caméra de recul'],
    images: images('veh-corolla-2020', [
      ['/vehicles/toyota-corolla-2020.jpg', 'Toyota Corolla, vue latérale'],
      ['/vehicles/toyota-corolla-2020-2.jpg', 'Toyota Corolla berline, vue avant'],
      ['/vehicles/toyota-corolla-2020-3.jpg', 'Toyota Corolla berline, vue arrière'],
      ['/vehicles/toyota-corolla-2020-4.jpg', 'Toyota Corolla, habitacle'],
    ])
  },
  {
    id: 'veh-sportage-2021',
    slug: 'kia-sportage-2021',
    brand: 'Kia',
    model: 'Sportage',
    year: 2021,
    price: 14500000,
    mileage: 41000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    color: 'Noir',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Très bon',
    status: 'sold' as const,
    featured: false,
    description: 'Kia Sportage 2021, SUV compact diesel déjà vendu.',
    equipment: ['Caméra de recul', 'Climatisation automatique', 'Écran tactile'],
    images: images('veh-sportage-2021', [
      ['/vehicles/kia-sportage-2021.jpg', 'Kia Sportage, vue avant'],
      ['/vehicles/kia-sportage-2021-2.jpg', 'Kia Sportage, vue arrière'],
      ['/vehicles/kia-sportage-2021-3.jpg', 'Kia Sportage, vue arrière trois-quarts'],
    ])
  },
  {
    id: 'veh-patrol-2019',
    slug: 'nissan-patrol-2019',
    brand: 'Nissan',
    model: 'Patrol',
    year: 2019,
    price: 27800000,
    mileage: 78000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Blanc',
    bodyType: 'SUV',
    doors: 5,
    seats: 7,
    condition: 'Bon',
    status: 'available' as const,
    featured: false,
    description: 'Nissan Patrol 2019, grand SUV 7 places robuste et spacieux.',
    equipment: ['7 places', '4x4', 'Climatisation arrière'],
    images: images('veh-patrol-2019', [
      ['/vehicles/nissan-patrol-2019.jpg', 'Nissan Patrol, vue avant'],
      ['/vehicles/nissan-patrol-2019-2.jpg', 'Nissan Patrol, vue arrière'],
      ['/vehicles/nissan-patrol-2019-3.jpg', 'Nissan Patrol, habitacle'],
      ['/vehicles/nissan-patrol-2019-4.jpg', 'Nissan Patrol, vue avant trois-quarts'],
    ])
  },
  {
    id: 'veh-3008-2022',
    slug: 'peugeot-3008-2022',
    brand: 'Peugeot',
    model: '3008',
    year: 2022,
    price: 17400000,
    mileage: 29000,
    fuel: 'Diesel',
    transmission: 'Automatique',
    color: 'Gris artense',
    bodyType: 'SUV',
    doors: 5,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: false,
    description: 'Peugeot 3008 2022, SUV élégant au i-Cockpit caractéristique.',
    equipment: ['i-Cockpit numérique', 'Caméra de recul', 'Grip Control'],
    images: images('veh-3008-2022', [
      ['/vehicles/peugeot-3008-2022.jpg', 'Peugeot 3008, vue avant'],
      ['/vehicles/peugeot-3008-2022-2.jpg', 'Peugeot 3008, vue arrière'],
      ['/vehicles/peugeot-3008-2022-3.jpg', 'Peugeot 3008, vue latérale'],
    ])
  },
  {
    id: 'veh-classe-c-2021',
    slug: 'mercedes-benz-classe-c-2021',
    brand: 'Mercedes-Benz',
    model: 'Classe C',
    year: 2021,
    price: 22500000,
    mileage: 34000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Gris sélénite',
    bodyType: 'Berline',
    doors: 4,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: false,
    description: 'Mercedes-Benz Classe C 2021, berline premium au confort soigné.',
    equipment: ['Sellerie cuir', 'Écran multimédia', 'Caméra de recul'],
    images: images('veh-classe-c-2021', [
      ['/vehicles/mercedes-benz-classe-c-2021.jpg', 'Mercedes-Benz Classe C, vue avant'],
      ['/vehicles/mercedes-benz-classe-c-2021-2.jpg', 'Mercedes-Benz Classe C, vue avant trois-quarts'],
      ['/vehicles/mercedes-benz-classe-c-2021-3.jpg', 'Mercedes-Benz Classe C, vue arrière'],
    ])
  },
  {
    id: 'veh-hilux-2020',
    slug: 'toyota-hilux-2020',
    brand: 'Toyota',
    model: 'Hilux',
    year: 2020,
    price: 19800000,
    mileage: 67000,
    fuel: 'Diesel',
    transmission: 'Manuelle',
    color: 'Blanc',
    bodyType: 'Pick-up',
    doors: 4,
    seats: 5,
    condition: 'Très bon',
    status: 'available' as const,
    featured: false,
    description: 'Toyota Hilux 2020 double cabine, pick-up robuste et polyvalent.',
    equipment: ['Double cabine', '4x4', 'Climatisation'],
    images: images('veh-hilux-2020', [
      ['/vehicles/toyota-hilux-2020.jpg', 'Toyota Hilux, vue avant'],
      ['/vehicles/toyota-hilux-2020-2.jpg', 'Toyota Hilux, vue avant trois-quarts'],
      ['/vehicles/toyota-hilux-2020-3.jpg', 'Toyota Hilux, vue arrière'],
    ])
  },
  {
    id: 'veh-yaris-2022',
    slug: 'toyota-yaris-2022',
    brand: 'Toyota',
    model: 'Yaris',
    year: 2022,
    price: 0,
    mileage: 24000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Blanc',
    bodyType: 'Citadine',
    doors: 5,
    seats: 5,
    condition: 'Excellent',
    status: 'available' as const,
    featured: true,
    description: 'Toyota Yaris 2022 proposée à la location, économique et facile à conduire en ville.',
    equipment: ['Climatisation', 'Bluetooth', 'Caméra de recul'],
    images: images('veh-yaris-2022', [
      ['/vehicles/toyota-yaris-2022.jpg', 'Toyota Yaris, vue avant'],
      ['/vehicles/toyota-yaris-2022-2.jpg', 'Toyota Yaris, vue avant trois-quarts'],
    ])
  },
  {
    id: 'veh-accent-2021',
    slug: 'hyundai-accent-2021',
    brand: 'Hyundai',
    model: 'Accent',
    year: 2021,
    price: 0,
    mileage: 38000,
    fuel: 'Essence',
    transmission: 'Automatique',
    color: 'Gris',
    bodyType: 'Berline',
    doors: 4,
    seats: 5,
    condition: 'Très bon',
    status: 'available' as const,
    featured: false,
    description: 'Hyundai Accent 2021 disponible à la location, confortable pour les trajets quotidiens.',
    equipment: ['Climatisation', 'Bluetooth', 'Vitres électriques'],
    images: images('veh-accent-2021', [
      ['/vehicles/hyundai-accent-2021.jpg', 'Hyundai Accent, vue avant'],
      ['/vehicles/hyundai-accent-2021-3.jpg', 'Hyundai Accent, vue arrière'],
      ['/vehicles/hyundai-accent-2021-4.jpg', 'Hyundai Accent, vue avant trois-quarts'],
    ])
  },
];

const rentalOffers: Record<string, { forSale: boolean; forRent: boolean; rentalDailyPrice: number | null; rentStatus: 'available' | 'rented' }> = {
  'veh-prado-2021': { forSale: true, forRent: true, rentalDailyPrice: 90000, rentStatus: 'available' },
  'veh-gle-2022': { forSale: true, forRent: false, rentalDailyPrice: null, rentStatus: 'available' },
  'veh-x5-2021': { forSale: true, forRent: false, rentalDailyPrice: null, rentStatus: 'available' },
  'veh-rr-2020': { forSale: true, forRent: true, rentalDailyPrice: 110000, rentStatus: 'available' },
  'veh-rav4-2022': { forSale: true, forRent: true, rentalDailyPrice: 55000, rentStatus: 'available' },
  'veh-tucson-2023': { forSale: true, forRent: true, rentalDailyPrice: 60000, rentStatus: 'available' },
  'veh-corolla-2020': { forSale: true, forRent: true, rentalDailyPrice: 35000, rentStatus: 'available' },
  'veh-sportage-2021': { forSale: true, forRent: false, rentalDailyPrice: null, rentStatus: 'available' },
  'veh-patrol-2019': { forSale: true, forRent: true, rentalDailyPrice: 80000, rentStatus: 'rented' },
  'veh-3008-2022': { forSale: true, forRent: false, rentalDailyPrice: null, rentStatus: 'available' },
  'veh-classe-c-2021': { forSale: true, forRent: true, rentalDailyPrice: 75000, rentStatus: 'available' },
  'veh-hilux-2020': { forSale: true, forRent: true, rentalDailyPrice: 70000, rentStatus: 'available' },
  'veh-yaris-2022': { forSale: false, forRent: true, rentalDailyPrice: 30000, rentStatus: 'available' },
  'veh-accent-2021': { forSale: false, forRent: true, rentalDailyPrice: 28000, rentStatus: 'available' },
};

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? 'admin@ivoiremotors.ci').toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? 'IvoireMotors2026!';
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: { passwordHash, fullName: 'Administrateur' },
    create: { email, passwordHash, fullName: 'Administrateur' },
  });

  for (const vehicle of vehicles) {
    const { images: vehicleImages, ...data } = vehicle;
    const offer = rentalOffers[vehicle.id] ?? {
      forSale: true,
      forRent: false,
      rentalDailyPrice: null,
      rentStatus: 'available' as const,
    };
    const existing = await prisma.vehicle.findUnique({
      where: { id: vehicle.id },
      select: { videoUrl: true },
    });
    const seededVideo = 'videoUrl' in vehicle ? vehicle.videoUrl : null;
    await prisma.vehicle.upsert({
      where: { id: vehicle.id },
      update: {
        ...offer,
        ...(existing?.videoUrl ? {} : { videoUrl: seededVideo }),
      },
      create: {
        ...data,
        ...offer,
        videoUrl: seededVideo,
        images: { create: vehicleImages },
      },
    });

    const currentImages = await prisma.vehicleImage.findMany({
      where: { vehicleId: vehicle.id },
      select: { url: true },
    });
    const usesDemoPhotos =
      currentImages.length === 0 ||
      currentImages.every((image) => image.url.includes('images.unsplash.com') || image.url.startsWith('/vehicles/'));
    if (usesDemoPhotos) {
      await prisma.vehicleImage.deleteMany({ where: { vehicleId: vehicle.id } });
      await prisma.vehicleImage.createMany({
        data: vehicleImages.map((image) => ({
          ...image,
          vehicleId: vehicle.id,
        })),
      });
    }
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
