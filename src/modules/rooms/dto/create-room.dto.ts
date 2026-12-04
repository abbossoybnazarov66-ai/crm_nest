import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({ example: 1, description: 'Qaysi filialga' })
  @IsInt()
  branch_id: number;

  @ApiProperty({ example: '101' })
  @IsString()
  @IsNotEmpty({ message: "Xona nomi bo'sh bo'lmasligi kerak" })
  name: string;

  @ApiProperty({ example: 20, description: "Nechta o'quvchi sig'adi" })
  @IsInt({ message: "Sig'im butun son bo'lsin" })
  @Min(1, { message: "Sig'im kamida 1 bo'lsin" })
  capacity: number;
}