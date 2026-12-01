import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put } from '@nestjs/common';
import { CentersService } from './centers.service';
import { CreateCenterDto } from './dto/create-center.dto';
import { UpdateCenterDto } from './dto/update-center.dto';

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
    delelteCenter(@Param("id",ParseIntPipe) id : number){
       return this.centerService.deleteTeacher(id)

    }
    
}

