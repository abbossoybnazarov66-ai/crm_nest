import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../core/database/prisma.service';
import { Status } from '../../generated/prisma/enums';
import argon from 'argon2';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

@Injectable()
export class StaffService {


    constructor(private readonly prisma: PrismaService) { }

    private async checkBranch(branch_id: number, user: any) {
        if (!user.center_id) {
            throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
        }
        const branch = await this.prisma.branch.findFirst({
            where: { id: branch_id, center_id: user.center_id, status: { not: 'DELETED' } },
        });

        if (user.role === 'ADMIN' && user.branch_id !== branch_id) {
            throw new ForbiddenException("Siz faqat o'z filialingiz bilan ishlay olasiz");
        }
        if (!branch) {
            throw new NotFoundException('Filial topilmadi');
        }

    }

    private async findOwnStaff(id: number, user: any) {
        if (!user.center_id) {
            throw new ForbiddenException("Siz hech qaysi markazga biriktirilmagansiz");
        }
        const staffs = await this.prisma.staffs.findFirst({
            where: {
                id,
                status: {
                    not: "DELETED"
                }, branch: { center_id: user.center_id }
            }
        })
        if (staffs) {
            throw new NotFoundException('Xona topilmadi')
        }

        if (user.role === 'ADMIN' && user.branch_id !== room.branch_id) {
            throw new ForbiddenException("Siz faqat o'z filialingiz bilan ishlay olasiz");
        }
        return staffs
    }
    private checkCanChange(staff: any, user: any) {
        if (staff.role === 'CREATOR') {
            throw new ForbiddenException("Markaz egasini o'zgartirib bo'lmaydi");
        }
        if (staff.id === user.id) {
            throw new ForbiddenException("O'zingizni o'zgartira olmaysiz");
        }
    }

    async getStaffs(user: any) {
        const staffs = await this.prisma.staffs.findMany({ where: { center_id: user.center_id, status: Status.ACTIVE }, omit: { password: true }, orderBy: { id: 'asc' } })


        return { message: 'Barcha hodimlar', data: staffs };
    }


    async getOneStaff(id: number, user: any) {
        const staff = await this.findOwnStaff(id, user);
        return { message: 'Hodim', data: staff };
    }

    async createStaff(payload: CreateStaffDto, user: any) {
        await this.checkBranch(payload.branch_id, user);

        const phoneExists = await this.prisma.staffs.findUnique({ where: { phone: payload.phone } });
        if (phoneExists) {
            throw new ConflictException('Bu telefon raqam band');
        }

        if (payload.email) {
            const emailExists = await this.prisma.staffs.findUnique({ where: { email: payload.email } });
            if (emailExists) {
                throw new ConflictException('Bu email band');
            }
        }

        const staff = await this.prisma.staffs.create({
            data: {
                ...payload,
                birth_date: payload.birth_date ? new Date(payload.birth_date) : undefined,
                password: await argon.hash(payload.password),
                center_id: user.center_id,            // ← tokendan
            },
            omit: { password: true },
        });

        return { message: 'Hodim yaratildi', data: staff };
    }

    async updateStaff(id: number, payload: UpdateStaffDto, user: any) {
        const staff = await this.findOwnStaff(id, user);
        this.checkCanChange(staff, user);

        if (payload.branch_id) {
            await this.checkBranch(payload.branch_id, user);
        }

        if (payload.phone) {
            const exists = await this.prisma.staffs.findFirst({
                where: { id: { not: id }, phone: payload.phone },
            });
            if (exists) {
                throw new ConflictException('Bu telefon raqam band');
            }

            if (payload.email) {
                const exists = await this.prisma.staffs.findFirst({
                    where: { id: { not: id }, email: payload.email },
                });
                if (exists) {
                    throw new ConflictException('Bu email band');
                }
            }


            const updated = await this.prisma.staffs.update({
                where: { id },
                data: {
                    ...payload,
                    birth_date: payload.birth_date ? new Date(payload.birth_date) : undefined,
                    password: payload.password ? await argon.hash(payload.password) : undefined,
                },
                omit: { password: true },
            });

            return { message: 'Hodim yangilandi', data: updated };
        }
    }
    async deleteStaff(id: number, user: any) {
        const staff = await this.findOwnStaff(id, user);
        this.checkCanChange(staff, user);

        await this.prisma.staffs.update({
            where: { id },
            data: { status: Status.DELETED },
        });

        return { message: "Hodim o'chirildi" };

    }

}