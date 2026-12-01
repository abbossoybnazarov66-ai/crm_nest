import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: '+998779781707', description: 'Telefon raqam yoki Email' })
  @IsString()
  @IsNotEmpty({ message: "Telefon raqam yoki email kiriting" })
  login: string;

  @ApiProperty({ example: 'Abbos07()' })
  @IsString()
  @MinLength(8, { message: "Parol kamida 8 ta belgi bo'lishi kerak" })
  password: string;
}