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


    async updateCenters(id: number, payload: UpdateCenterDto) {

        const center = await this.prisma.centers.findUnique({ where: { id } })

        if (!center || center.status == "DELETED") {
            throw new NotFoundException('Markaz topilmadi');
        }



        if (payload.name || payload.phone) {
            const exist = await this.prisma.centers.findFirst({
                where: {
                    id: { not: id },
                    OR: [
                        ...(payload.name ? [{ name: payload.name }] : []),
                        ...(payload.phone ? [{ phone: payload.phone }] : []),
                    ]
                }

            })
            if (exist) {
                throw new ConflictException('Bu nom yoki telefon allaqachon band')
            }

        }

        if (payload.password) {
            payload.password = await argon.hash(payload.password);
        }

        const updated = await this.prisma.centers.update({
            where: { id },
            data: payload,
            omit: { password: true }
        })

        return {message : "succesefully updated", data : updated}
    }

    async deleteCenter(id: number) {
        const center = await this.prisma.centers.findUnique({ where: { id } })

        if (!center || center.status == "DELETED") {
            throw new NotFoundException('Markaz topilmadi');
        }


        await this.prisma.centers.update({
            where : {id},
            data : {status : "DELETED"}
        })

        return {message : "markaz deleted", }
    }

}


