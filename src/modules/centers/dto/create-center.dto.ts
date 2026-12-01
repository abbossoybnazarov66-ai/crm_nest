import { ApiProperty } from "@nestjs/swagger";
import { IsString, IsNotEmpty, Matches, MinLength } from "class-validator"
export class CreateCenterDto {
  @ApiProperty({ example: "Najot Ta'lim", description: 'Markaz nomi' })
  @IsString()
  @IsNotEmpty({ message: "Markaz nomi bo'sh bo'lmasligi kerak" })
  name: string;

  @ApiProperty({ example: '+998901234567' })
  @Matches(/^\+998\d{9}$/, { message: "Telefon +998XXXXXXXXX bo'lsin" })
  phone: string;

  @ApiProperty({ example: '123456', minLength: 6 })
  @IsString()
  @MinLength(6, { message: 'Parol kamida 6 ta belgi' })
  password: string;
}

