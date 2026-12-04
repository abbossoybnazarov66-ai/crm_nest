import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { RoomsService } from './rooms.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { StaffRole } from '../../generated/prisma/enums';
import { ROLES } from '../../common/decorators/roles.decorator';


@ApiTags('rooms')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
@Controller('rooms')
export class RoomsController {
    constructor(private readonly roomService: RoomsService) { }

    @Get()
    getRooms(@Query('branch_id', ParseIntPipe) branch_id: number, @CurrentUser() user: any) {
        return this.roomService.getRooms(branch_id, user)
    }

    @Get('archive')
    getArchivedRooms(@Query('branch_id', ParseIntPipe) branch_id: number, @CurrentUser() user: any) {
        return this.roomService.getArchivedRooms(branch_id, user)

    }
    @Post()
    createRooms(@Body() payload: CreateRoomDto, @CurrentUser() user: any) {
        return this.roomService.createRooms(payload, user)
    }

    @Put(':id')
    updateRoom(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateRoomDto,
        @CurrentUser() user: any,
    ) {
        return this.roomService.updateRoom(id, payload, user);
    }

    @Delete(':id')
    deleteRoom(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
        return this.roomService.deleteRooms(id, user);
    }

}
