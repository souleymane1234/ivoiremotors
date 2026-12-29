import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateContactDto, UpdateContactStatusDto } from './contact.dto.js';
import { ContactsService } from './contacts.service.js';

@Controller()
export class ContactsController {
  constructor(private readonly contacts: ContactsService) {}

  @Post('contacts')
  create(@Body() dto: CreateContactDto) {
    return this.contacts.create(dto);
  }

  @Get('admin/contacts')
  @UseGuards(JwtAuthGuard)
  list() {
    return this.contacts.list();
  }

  @Patch('admin/contacts/:id')
  @UseGuards(JwtAuthGuard)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateContactStatusDto) {
    return this.contacts.updateStatus(id, dto);
  }
}
