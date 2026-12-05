import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { ROLES } from '../../common/decorators/roles.decorator';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { StaffRole } from '../../generated/prisma/enums';
import { StaffsService } from './staffs.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

@ApiTags('Staffs')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@ROLES(StaffRole.CREATOR)
@Controller('staffs')
export class StaffsController {
  constructor(private readonly staffsService: StaffsService) {}

  @Get()
  @ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
  getStaffs(@CurrentUser() user: any) {
    return this.staffsService.getStaffs(user);
  }

  @Get(':id')
  @ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
  getOneStaff(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
    return this.staffsService.getOneStaff(id, user);
  }

  @Post()
  createStaff(@Body() payload: CreateStaffDto, @CurrentUser() user: any) {
    return this.staffsService.createStaff(payload, user);
  }

  @Put(':id')
  updateStaff(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateStaffDto,
    @CurrentUser() user: any,
  ) {
    return this.staffsService.updateStaff(id, payload, user);
  }

  @Delete(':id')
  deleteStaff(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
    return this.staffsService.deleteStaff(id, user);
  }
}