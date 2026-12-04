import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches } from 'class-validator';

export class CreateBranchDto {
  @ApiProperty({ example: 'Filial 1' })
  @IsString()
  @IsNotEmpty({ message: "Filial nomi bo'sh bo'lmasligi kerak" })
  name: string;

  @ApiProperty({ example: '+998334082808' })
  @Matches(/^\+998\d{9}$/, { message: "Telefon +998XXXXXXXXX bo'lsin" })
  phone: string;

  @ApiProperty({ example: "Toshkent sh, Farg'ona yo'li, 13/31" })
  @IsString()
  @IsNotEmpty({ message: "Manzil bo'sh bo'lmasligi kerak" })
  address: string;
}