import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { serializeContact } from '../common/serialize.js';
import { CreateContactDto, UpdateContactStatusDto } from './contact.dto.js';

@Injectable()
export class ContactsService {
  constructor(private readonly prisma: PrismaService) {}

  async list() {
    const contacts = await this.prisma.contactRequest.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return contacts.map(serializeContact);
  }

  async create(dto: CreateContactDto) {
    const contact = await this.prisma.contactRequest.create({
      data: {
        fullName: dto.full_name.trim(),
        phone: dto.phone.trim(),
        email: dto.email?.trim() || null,
        vehicleId: dto.vehicle_id || null,
        vehicleLabel: dto.vehicle_label || null,
        service: dto.service || null,
        message: dto.message.trim(),
      },
    });
    return serializeContact(contact);
  }

  async updateStatus(id: string, dto: UpdateContactStatusDto) {
    const existing = await this.prisma.contactRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Demande introuvable.');
    const contact = await this.prisma.contactRequest.update({
      where: { id },
      data: { status: dto.status },
    });
    return serializeContact(contact);
  }
}
