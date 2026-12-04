import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches, MinLength } from 'class-validator';

export class CreateCenterDto {
  // ---------- Markaz ----------
  @ApiProperty({ example: "Najot Ta'lim" })
  @IsString()
  @IsNotEmpty({ message: "Markaz nomi bo'sh bo'lmasligi kerak" })
  name: string;

  @ApiProperty({ example: '+998712000000' })
  @Matches(/^\+998\d{9}$/, { message: "Telefon +998XXXXXXXXX bo'lsin" })
  phone: string;

  // ---------- Markaz egasi (CREATOR) ----------
  @ApiProperty({ example: 'Ali Valiyev' })
  @IsString()
  @IsNotEmpty({ message: "Ega ismi bo'sh bo'lmasligi kerak" })
  owner_name: string;

  @ApiProperty({ example: '+998901112233' })
  @Matches(/^\+998\d{9}$/, { message: "Ega telefoni +998XXXXXXXXX bo'lsin" })
  owner_phone: string;

  @ApiProperty({ example: 'Ali12345' })
  @IsString()
  @MinLength(8, { message: "Parol kamida 8 ta belgi bo'lishi kerak" })
  owner_password: string;
}