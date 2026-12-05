import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEmail, IsEnum, IsIn, IsInt, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, Matches, MinLength } from 'class-validator';
import { Gender, StaffRole } from '../../../generated/prisma/enums';

export class CreateStaffDto {
  @ApiProperty({ example: 'Olivia Rhye' })
  @IsString()
  @IsNotEmpty({ message: "FIO bo'sh bo'lmasligi kerak" })
  name: string;

  @ApiProperty({ example: 'ADMIN', enum: ['ADMIN', 'ACCOUNTANT'] })
  @IsIn(['ADMIN', 'ACCOUNTANT'], { message: "Rol faqat ADMIN yoki ACCOUNTANT bo'lishi mumkin" })
  role: StaffRole

  @ApiProperty({ example: 1, description: 'Qaysi filialda ishlaydi' })
  @IsInt()
  branch_id: number;

  @ApiProperty({ example: '+998334082808' })
  @IsPhoneNumber('UZ',  { message: "Telefon +998XXXXXXXXX bo'lsin" })
  phone: string;

  @ApiPropertyOptional({ example: 'olivia@gmail.com' })
  @IsOptional()
  @IsEmail({}, { message: "Email noto'g'ri" })
  email?: string;

  @ApiPropertyOptional({ example: '1990-03-01' })
  @IsOptional()
  @IsDateString({}, { message: "Sana YYYY-MM-DD ko'rinishida bo'lsin" })
  birth_date?: string;

  @ApiPropertyOptional({ enum: Gender })
  @IsOptional()
  @IsEnum(Gender)
  gender?: Gender;

  @ApiProperty({ example: 'Olivia123' })
  @IsString()
  @MinLength(8, { message: "Parol kamida 8 ta belgi bo'lishi kerak" })
  password: string;
}