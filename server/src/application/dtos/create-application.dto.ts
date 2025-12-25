import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

export class CreateApplicationDto {
  @IsString()
  @IsNotEmpty()
  applicant_name: string;

  @IsEmail()
  applicant_email: string;

  @IsString()
  @IsNotEmpty()
  permit_type: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  description?: string;
}