import { IsEmail, IsIn, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateContactDto {
  @IsString()
  @MinLength(2)
  full_name!: string;

  @IsString()
  @MinLength(6)
  phone!: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  vehicle_id?: string;

  @IsOptional()
  @IsString()
  vehicle_label?: string;

  @IsOptional()
  @IsIn(['vente', 'location'])
  service?: 'vente' | 'location';

  @IsString()
  @MinLength(4)
  message!: string;
}

export class UpdateContactStatusDto {
  @IsIn(['nouveau', 'en_cours', 'contacte', 'cloture'])
  status!: 'nouveau' | 'en_cours' | 'contacte' | 'cloture';
}
