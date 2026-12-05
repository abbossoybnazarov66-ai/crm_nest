import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Status } from '../../generated/prisma/enums';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Injectable()
export class RoomsService {
    constructor(private readonly prisma: PrismaService) { }

    private async checkBranch(branch_id: number, user: any) {
        const branch = await this.prisma.branch.findFirst({ where: { id: branch_id, center_id: user.center_id, status: { not: "DELETED" } } })
        if (!user.center_id) {
            throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
        }
        if (!branch) {
            throw new NotFoundException('Filial topilmadi');
        }

        if (user.role === 'ADMIN' && user.branch_id !== branch_id) {
            throw new ForbiddenException("Siz faqat o'z filialingiz bilan ishlay olasiz");
        }
    }


    private async findOwnRoom(id: number, user: any) {
        if (!user.center_id) {
            throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
        }
        const room = await this.prisma.rooms.findFirst({
            where: {
                id,
                status: {
                    not: "DELETED"
                }, branch: { center_id: user.center_id }
            }

        })
        if (!room) {
            throw new NotFoundException('Xona topilmadi');
        }
        if (user.role === 'ADMIN' && user.branch_id !== room.branch_id) {
            throw new ForbiddenException("Siz faqat o'z filialingiz bilan ishlay olasiz");
        }

        return room;
    }
    async getRooms(branch_id: number, user: any) {

        if (!user.center_id) {
            throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
        }
        await this.checkBranch(branch_id, user);

        const rooms = await this.prisma.rooms.findMany({
            where: { branch_id, status: Status.ACTIVE },
            orderBy: { name: 'asc' },
        });
        return { message: 'Filial xonalari', data: rooms };
    }


    async getArchivedRooms(branch_id: number, user: any) {
        await this.checkBranch(branch_id, user);

        const rooms = await this.prisma.rooms.findMany({ where: { branch_id, status: Status.DELETED }, orderBy: { id: "asc" } })

        return { message: 'Arxivdagi xonalar', data: rooms };
    }

    async createRooms(payload: CreateRoomDto, user: any) {
        await this.checkBranch(payload.branch_id, user)

        const exists = await this.prisma.rooms.findFirst({ where: { branch_id: payload.branch_id, name: payload.name } })
        if (exists) {
            throw new ConflictException("Bu filialda shu nomli xona bor")
        }
        const room = await this.prisma.rooms.create({ data: payload })
        return { message: 'Xona yaratildi', data: room }

    }

    async updateRoom(id: number, payload: UpdateRoomDto, user: any) {
        const room = await this.findOwnRoom(id, user)

        if (payload.name) {
            const exists = await this.prisma.rooms.findFirst({ where: { id: { not: id }, branch_id: room.branch_id, name: payload.name } })

            if (exists) {
                throw new ConflictException('Bu filialda shu nomli xona bor');
            }
        }


        const rooms = await this.prisma.rooms.update({ where: { id }, data: payload });
        return { message: 'Xona yangilandi', data: rooms };


    }

    async deleteRooms(id: number, user: any) {
        await this.findOwnRoom(id, user)
        await this.prisma.rooms.update({ where: { id }, data: { status: Status.DELETED } })

        return { message: "Xona arxivga o'tkazildi" }
    }
}