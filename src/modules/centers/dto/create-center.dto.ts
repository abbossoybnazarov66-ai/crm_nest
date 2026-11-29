import { IsString,IsNotEmpty, Matches, MinLength } from "class-validator"
export class CreateCenterDto{
    @IsString()
    @IsNotEmpty()
    name: string;

    @Matches(/^\+998\d{9}$/, { message: "Telefon +998XXXXXXXXX bo'lsin" })
  phone: string;

  @IsString()
  @MinLength(6, { message: "Parol kamida 6 ta belgi" })
  password: string;
}

