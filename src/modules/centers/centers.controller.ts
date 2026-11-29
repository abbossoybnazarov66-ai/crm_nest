import { Controller, Get } from '@nestjs/common';
import { CentersService } from './centers.service';

@Controller('centers')
export class CentersController {
    constructor(private readonly centerService: CentersService) { }

    @Get()
    getCenters() {
        return this.centerService.getCenters()
    }
}

