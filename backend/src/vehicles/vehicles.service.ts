import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { serializeVehicle, slugify } from '../common/serialize.js';
import { VehicleDto } from './vehicle.dto.js';

@Injectable()
export class VehiclesService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const vehicles = await this.prisma.vehicle.findMany({
      include: { images: true },
      orderBy: { createdAt: 'desc' },
    });
    return vehicles.map(serializeVehicle);
  }

  async getBySlug(slug: string) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { slug },
      include: { images: true },
    });
    return vehicle ? serializeVehicle(vehicle) : null;
  }

  async getById(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({
      where: { id },
      include: { images: true },
    });
    return vehicle ? serializeVehicle(vehicle) : null;
  }

  async create(dto: VehicleDto) {
    this.assertOffer(dto);
    const slug = await this.uniqueSlug(slugify(dto.brand, dto.model, dto.year));
    const vehicle = await this.prisma.vehicle.create({
      data: {
        ...this.toData(dto),
        slug,
        images: { create: this.toImages(dto) },
      },
      include: { images: true },
    });
    return serializeVehicle(vehicle);
  }

  async update(id: string, dto: VehicleDto) {
    this.assertOffer(dto);
    await this.ensureExists(id);
    const slug = await this.uniqueSlug(slugify(dto.brand, dto.model, dto.year), id);
    const vehicle = await this.prisma.$transaction(async (tx) => {
      await tx.vehicleImage.deleteMany({ where: { vehicleId: id } });
      return tx.vehicle.update({
        where: { id },
        data: {
          ...this.toData(dto),
          slug,
          images: { create: this.toImages(dto) },
        },
        include: { images: true },
      });
    });
    return serializeVehicle(vehicle);
  }

  async remove(id: string) {
    await this.ensureExists(id);
    await this.prisma.vehicle.delete({ where: { id } });
  }

  private toData(dto: VehicleDto) {
    return {
      brand: dto.brand,
      model: dto.model,
      year: dto.year,
      price: dto.price,
      mileage: dto.mileage,
      fuel: dto.fuel,
      transmission: dto.transmission,
      color: dto.color,
      bodyType: dto.body_type,
      doors: dto.doors,
      seats: dto.seats,
      condition: dto.condition,
      status: dto.status,
      forSale: dto.for_sale,
      forRent: dto.for_rent,
      rentalDailyPrice: dto.for_rent ? dto.rental_daily_price ?? 0 : null,
      rentStatus: dto.rent_status,
      featured:
        dto.featured &&
        ((dto.for_sale && dto.status !== 'sold') || (dto.for_rent && dto.rent_status !== 'rented')),
      description: dto.description,
      videoUrl: dto.video_url?.trim() ? dto.video_url.trim() : null,
      equipment: dto.equipment,
    };
  }

  private assertOffer(dto: VehicleDto) {
    if (!dto.for_sale && !dto.for_rent) {
      throw new BadRequestException('Le véhicule doit être proposé à la vente, à la location, ou les deux.');
    }
    if (dto.for_sale && dto.price <= 0) {
      throw new BadRequestException('Indiquez un prix de vente.');
    }
    if (dto.for_rent && !(dto.rental_daily_price && dto.rental_daily_price > 0)) {
      throw new BadRequestException('Indiquez un tarif journalier de location.');
    }
  }

  private toImages(dto: VehicleDto) {
    const primaryIndex = Math.max(
      0,
      dto.images.findIndex((image) => image.is_primary),
    );
    const ordered = dto.images.length
      ? [dto.images[primaryIndex], ...dto.images.filter((_, index) => index !== primaryIndex)]
      : [];
    return ordered.map((image, index) => ({
      url: image.url,
      alt: image.alt || `${dto.brand} ${dto.model} — photo ${index + 1}`,
      sortOrder: index,
      isPrimary: index === 0,
    }));
  }

  private async uniqueSlug(base: string, ignoreId?: string) {
    let slug = base;
    let index = 2;
    while (true) {
      const existing = await this.prisma.vehicle.findUnique({ where: { slug } });
      if (!existing || existing.id === ignoreId) return slug;
      slug = `${base}-${index}`;
      index += 1;
    }
  }

  private async ensureExists(id: string) {
    const vehicle = await this.prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) throw new NotFoundException('Véhicule introuvable.');
  }
}
