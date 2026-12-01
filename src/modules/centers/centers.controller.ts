import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from '../../common/guards/guards/auth.guard';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('centers')
export class CentersController {
    constructor(private readonly centerService: CentersService) { }

    @Get()
    getCenters() {
        return this.centerService.getCenters()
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

