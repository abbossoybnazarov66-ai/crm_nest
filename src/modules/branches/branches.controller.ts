import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiTags } from "@nestjs/swagger";
import { RolesGuard } from "../../common/guards/roles.guard";
import { AuthGuard } from "../../common/guards/auth.guard";
import { ROLES } from "../../common/decorators/roles.decorator";
import { StaffRole } from "../../generated/prisma/enums";
import { BranchesService } from "./branches.service";
import { CurrentUser } from "../../common/decorators/current-user.decorator";
import { CreateBranchDto } from "./dto/create-branch.dto";
import { UpdateBranchDto } from "./dto/update-branch.dto";


@ApiTags('Branches')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard)
@Controller('branches')
@ROLES(StaffRole.CREATOR)
export class BranchesController {
    constructor(private readonly branchesService: BranchesService) { }
    @Get()
    @ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
    getBranches(@CurrentUser() user: any) {
        return this.branchesService.getBranches(user);
    }


    @Get(":id")
    @ROLES(StaffRole.CREATOR, StaffRole.ADMIN)
    getOneBranch(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
        return this.branchesService.getOneBranch(id, user)
    }

    @Post()
    createBranch(@Body() payload: CreateBranchDto, @CurrentUser() user: any) {
        return this.branchesService.createbranch(payload, user);
    }
    @Put(':id')
    updateBranch(
        @Param('id', ParseIntPipe) id: number,
        @Body() payload: UpdateBranchDto,
        @CurrentUser() user: any,
    ) {
        return this.branchesService.updateBranch(id, payload, user);
    }


    @Delete(':id')
    deleteBranch(@Param('id', ParseIntPipe) id: number, @CurrentUser() user: any) {
        return this.branchesService.deleteBranch(id, user);
    }
}