import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Status } from '../../generated/prisma/enums';
import { CreateBranchDto } from './dto/create-branch.dto';
import { UpdateBranchDto } from './dto/update-branch.dto';


@Injectable()
export class BranchesService {
    constructor(private readonly prisma: PrismaService) { }

   
    async getBranches(user: any) {
        const branches = await this.prisma.branch.findMany({ where: { center_id: user.center_id, status: Status.ACTIVE }, orderBy: { id: "asc" } })

        return { message: 'Barcha fliallar ', data: branches };
    }

    async getOneBranch(id: number, user: any) {
        const branch = await this.findOwnBranch(id, user);
        return { message: 'Filial', data: branch };
    }



    private async findOwnBranch(id: number, user: any) {
        if (!user.center_id) {
    throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
}
        const branch = await this.prisma.branch.findFirst({ where: { id, center_id: user.center_id, status: { not: "DELETED" } } })

        if (!branch) {
            throw new NotFoundException('Filial topilmadi');
        }

        return branch;
    }


    async createbranch(payload: CreateBranchDto, user: any) {
        const existBranch = await this.prisma.branch.findFirst({ where: { center_id: user.center_id, name: payload.name } })

        if (existBranch) {
            throw new ConflictException('Bu nomli filial allaqachon bor');

        }

        const branch = await this.prisma.branch.create({ data: { ...payload, center_id: user.center_id } })

        return { message: 'Filial yaratildi', data: branch };
    }


    async updateBranch(id: number, payload: UpdateBranchDto, user: any) {
        await this.findOwnBranch(id, user);

        if (payload.name) {
            const exists = await this.prisma.branch.findFirst({
                where: {
                    id: { not: id },
                    center_id: user.center_id,
                    name: payload.name,
                    status: { not: 'DELETED' },
                },
            });
            if (exists) {
                throw new ConflictException('Bu nomli filial allaqachon bor');
            }
        }

        const updated = await this.prisma.branch.update({
            where: { id },
            data: payload,
        });

        return { message: 'Filial yangilandi', data: updated };
    }


    async deleteBranch(id: number, user: any) {
        await this.findOwnBranch(id, user)

        await this.prisma.branch.update({ where: { id }, data: { status: Status.DELETED } })
        return { message: "Filial o'chirildi" };
    }
}