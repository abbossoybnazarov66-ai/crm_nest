import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.sercvice';
import { Status } from '../../generated/prisma/enums';
import { CreateCenterDto } from './dto/create-center.dto';
import argon from 'argon2';

@Injectable()

export class CentersService {
    constructor(private readonly prisma: PrismaService) { }

    async getCenters() {
        const centers = await this.prisma.centers.findMany({
            where: { status: Status.ACTIVE },
            omit: { password: true },
            orderBy: { id: "asc" }
        })

        return { message: 'barcha centerlar ', data: centers };
    }

    async createCenters(payload: CreateCenterDto) {
        const exists = await this.prisma.centers.findFirst({
            where: {
                OR: [{ name: payload.name }, { phone: payload.phone }],
            },
        });

        if (exists) {
            throw new ConflictException('Bu nom yoki telefon allaqachon band');
        }

        const hashedPass = await argon.hash(payload.password)
        const center = await this.prisma.centers.create({
            data: {
                ...payload,
                password: hashedPass
            },
            omit: { password: true }
        })
        return { message: 'Markaz muvaffaqiyatli yaratildi', data: center }
    }
}

