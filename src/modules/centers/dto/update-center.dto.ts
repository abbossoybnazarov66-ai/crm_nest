import { PartialType, PickType } from '@nestjs/swagger';
import { CreateCenterDto } from './create-center.dto';

export class UpdateCenterDto extends PartialType(
  PickType(CreateCenterDto, ['name', 'phone'] as const),
) {}