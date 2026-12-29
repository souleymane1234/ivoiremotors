import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { VehicleDto } from './vehicle.dto.js';
import { VehiclesService } from './vehicles.service.js';

@Controller()
export class VehiclesController {
  constructor(private readonly vehicles: VehiclesService) {}

  @Get('vehicles')
  list() {
    return this.vehicles.list();
  }

  @Get('vehicles/slug/:slug')
  async bySlug(@Param('slug') slug: string) {
    const vehicle = await this.vehicles.getBySlug(slug);
    if (!vehicle) throw new NotFoundException('Véhicule introuvable.');
    return vehicle;
  }

  @Get('vehicles/id/:id')
  async byId(@Param('id') id: string) {
    const vehicle = await this.vehicles.getById(id);
    if (!vehicle) throw new NotFoundException('Véhicule introuvable.');
    return vehicle;
  }

  @Post('admin/vehicles')
  @UseGuards(JwtAuthGuard)
  create(@Body() dto: VehicleDto) {
    return this.vehicles.create(dto);
  }

  @Patch('admin/vehicles/:id')
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() dto: VehicleDto) {
    return this.vehicles.update(id, dto);
  }

  @Delete('admin/vehicles/:id')
  @UseGuards(JwtAuthGuard)
  async remove(@Param('id') id: string) {
    await this.vehicles.remove(id);
    return { ok: true };
  }
}
