import { Type } from 'class-transformer';
import {
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from 'class-validator';

export class VehicleImageDto {
  @IsString()
  url!: string;

  @IsString()
  alt!: string;

  @IsOptional()
  @IsInt()
  sort_order?: number;

  @IsOptional()
  @IsBoolean()
  is_primary?: boolean;
}

export class VehicleDto {
  @IsString()
  brand!: string;

  @IsString()
  model!: string;

  @Type(() => Number)
  @IsInt()
  year!: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  price!: number;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  mileage!: number;

  @IsIn(['Essence', 'Diesel', 'Hybride', 'Électrique'])
  fuel!: string;

  @IsIn(['Automatique', 'Manuelle'])
  transmission!: string;

  @IsString()
  color!: string;

  @IsIn(['SUV', 'Berline', 'Pick-up', 'Citadine', 'Break', 'Coupé'])
  body_type!: string;

  @Type(() => Number)
  @IsInt()
  doors!: number;

  @Type(() => Number)
  @IsInt()
  seats!: number;

  @IsIn(['Excellent', 'Très bon', 'Bon'])
  condition!: string;

  @IsIn(['available', 'sold'])
  status!: 'available' | 'sold';

  @IsBoolean()
  for_sale!: boolean;

  @IsBoolean()
  for_rent!: boolean;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  rental_daily_price?: number | null;

  @IsIn(['available', 'rented'])
  rent_status!: 'available' | 'rented';

  @IsBoolean()
  featured!: boolean;

  @IsString()
  description!: string;

  @IsOptional()
  @IsString()
  video_url?: string | null;

  @IsArray()
  @IsString({ each: true })
  equipment!: string[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => VehicleImageDto)
  images!: VehicleImageDto[];
}
