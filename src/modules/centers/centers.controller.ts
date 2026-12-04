import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/auth.guard'; 
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';
import { StaffRole } from '../../generated/prisma/enums';
import { ROLES } from '../../common/decorators/roles.decorator';
import { RolesGuard } from '../../common/guards/roles.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';


@ApiBearerAuth()
@UseGuards(AuthGuard,RolesGuard)
@Controller('centers')
@ROLES(StaffRole.SUPER_ADMIN)
export class CentersController {
    constructor(private readonly centerService: CentersService) { }

    @Get()
    getCenters() {
        return this.centerService.getCenters()
    }

    @Get('me')
    @ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
    getMyCenter(@CurrentUser() user: any) {
        return this.centerService.getMyCenter(user)
    }


    @Post()
    createCenters(@Body()payload : CreateCenterDto){
        return this.centerService.createCenters(payload)
    }


    @Put(":id") 
    updateCenter (@Param("id",ParseIntPipe) id : number, @Body() payload : UpdateCenterDto){
        return this.centerService.updateCenters(id,payload)
    }

    @Delete(":id")
    deleteCenter(@Param("id",ParseIntPipe) id : number){
       return this.centerService.deleteCenter(id)

    }
    
}

