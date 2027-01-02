import type { ContactRequest, Vehicle, VehicleImage } from '../generated/prisma/client.js';

type VehicleWithImages = Vehicle & { images: VehicleImage[] };

export function serializeVehicle(vehicle: VehicleWithImages) {
  return {
    id: vehicle.id,
    slug: vehicle.slug,
    brand: vehicle.brand,
    model: vehicle.model,
    year: vehicle.year,
    price: vehicle.price,
    mileage: vehicle.mileage,
    fuel: vehicle.fuel,
    transmission: vehicle.transmission,
    color: vehicle.color,
    body_type: vehicle.bodyType,
    doors: vehicle.doors,
    seats: vehicle.seats,
    condition: vehicle.condition,
    status: vehicle.status,
    for_sale: vehicle.forSale,
    for_rent: vehicle.forRent,
    rental_daily_price: vehicle.rentalDailyPrice,
    rent_status: vehicle.rentStatus,
    featured: vehicle.featured,
    description: vehicle.description,
    video_url: vehicle.videoUrl,
    equipment: Array.isArray(vehicle.equipment) ? vehicle.equipment : [],
    images: vehicle.images
      .slice()
      .sort((a, b) => Number(b.isPrimary) - Number(a.isPrimary) || a.sortOrder - b.sortOrder)
      .map((image) => ({
        id: image.id,
        vehicle_id: image.vehicleId,
        url: image.url,
        alt: image.alt,
        sort_order: image.sortOrder,
        is_primary: image.isPrimary,
      })),
    created_at: vehicle.createdAt.toISOString(),
    updated_at: vehicle.updatedAt.toISOString(),
  };
}

export function serializeContact(contact: ContactRequest) {
  return {
    id: contact.id,
    full_name: contact.fullName,
    phone: contact.phone,
    email: contact.email,
    vehicle_id: contact.vehicleId,
    vehicle_label: contact.vehicleLabel,
    service: contact.service,
    message: contact.message,
    status: contact.status,
    created_at: contact.createdAt.toISOString(),
  };
}

export function slugify(...parts: Array<string | number>) {
  return parts
    .join(' ')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}
