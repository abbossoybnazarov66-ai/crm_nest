import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Status } from '../../generated/prisma/enums';
import { CreateCenterDto } from './dto/create-center.dto';
import argon from 'argon2';
import { UpdateCenterDto } from './dto/update-center.dto';

@Injectable()

export class CentersService {
    constructor(private readonly prisma: PrismaService) { }

    async getCenters() {
        const centers = await this.prisma.centers.findMany({
            where: { status: Status.ACTIVE },
            orderBy: { id: 'asc' },
        });

        return { message: 'Barcha markazlar', data: centers };
    }

    async getMyCenter(user: any) {
        const center = await this.prisma.centers.findUnique({ where: { id: user.center_id } })
        if (!center || center.status === 'DELETED') {
            throw new NotFoundException('Markaz topilmadi');
        }

        return { message: 'Mening markazim', data: center };
    }

    async createCenters(payload: CreateCenterDto) {

        const centerExists = await this.prisma.centers.findFirst({
            where: { OR: [{ name: payload.name }, { phone: payload.phone }] },
        });
        if (centerExists) {
            throw new ConflictException('Bu markaz nomi yoki telefoni allaqachon band');
        }


        const ownerExists = await this.prisma.staffs.findUnique({
            where: { phone: payload.owner_phone },
        });
        if (ownerExists) {
            throw new ConflictException("Bu telefon bilan hodim allaqachon ro'yxatdan o'tgan");
        }

        // 3. Markaz + egasi — birga yaratiladi
        const center = await this.prisma.centers.create({
            data: {
                name: payload.name,
                phone: payload.phone,
                staffs: {
                    create: {
                        name: payload.owner_name,
                        phone: payload.owner_phone,
                        password: await argon.hash(payload.owner_password),
                        role: 'CREATOR',
                    },
                },
            },
            include: {
                staffs: { select: { id: true, name: true, phone: true, role: true } },
            },
        });

        return { message: 'Markaz va uning egasi yaratildi', data: center };
    }

    async updateCenters(id: number, payload: UpdateCenterDto) {
        const center = await this.prisma.centers.findUnique({ where: { id } });

        if (!center || center.status === 'DELETED') {
            throw new NotFoundException('Markaz topilmadi');
        }

        if (payload.name || payload.phone) {
            const exist = await this.prisma.centers.findFirst({
                where: {
                    id: { not: id },
                    OR: [{ name: payload.name }, { phone: payload.phone }],
                },
            });
            if (exist) {
                throw new ConflictException('Bu nom yoki telefon allaqachon band');
            }
        }

        const updated = await this.prisma.centers.update({
            where: { id },
            data: payload,
        });

        return { message: 'Markaz muvaffaqiyatli yangilandi', data: updated };
    }

    async deleteCenter(id: number) {
        const center = await this.prisma.centers.findUnique({ where: { id } });

        if (!center || center.status === 'DELETED') {
            throw new NotFoundException('Markaz topilmadi');
        }

        await this.prisma.centers.update({
            where: { id },
            data: { status: 'DELETED' },
        });

        return { message: "Markaz o'chirildi" };
    }
}
