import { ForbiddenException, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from '../../core/database/prisma.service';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import argon from 'argon2';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService, private readonly jwt: JwtService, private readonly config: ConfigService) { }

    async login(payload: LoginDto) {

        const user = await this.prisma.staffs.findFirst({
            where: { OR: [{ phone: payload.login }, { email: payload.login }] },
            include: { center: true },
        })


        if (!user || user.status !== 'ACTIVE') {
            throw new UnauthorizedException("Login yoki parol xato kiritildi")
        }

        // Markaz faolmi? (Super admin'da markaz yo'q — tekshirilmaydi)
        if (user.center && user.center.status !== 'ACTIVE') {
            throw new ForbiddenException('Markaz faol emas')
        }

        const isValid = await argon.verify(user.password, payload.password)

        if (!isValid) {

            throw new UnauthorizedException("Login yoki parol xato kiritildi")
        }

        const TokenData = { id: user.id, role: user.role, branch_id: user.branch_id, center_id: user.center_id }


        const accessToken = await this.jwt.signAsync(TokenData, { secret: this.config.getOrThrow<string>("ACCESS_SECRET"), expiresIn: '30m' })

        const refreshToken = await this.jwt.signAsync(TokenData, { secret: this.config.getOrThrow('REFRESH_SECRET'), expiresIn: "7d" })

        return {
            message: 'Muvaffaqiyatli kirdingiz',
            role: user.role,
            accessToken,
            refreshToken,
        }

    }

}