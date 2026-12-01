import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PrismaService } from "../database/prisma.service";
import argon from "argon2";


@Injectable()
export class UserSeeder implements OnModuleInit {
    constructor(
        private readonly prisma: PrismaService,
        private readonly config: ConfigService,
    ) { }



    async onModuleInit() {
        const name = this.config.get<string>("ADMIN_NAME")
        const phone = this.config.get<string>("ADMIN_PHONE")
        const email = this.config.get<string>("ADMIN_EMAIL")
        const password = this.config.get<string>("ADMIN_PASSWORD")
        const birthDate = this.config.get<string>("ADMIN_BIRTH_DATE")

        if (!name || !phone || !email || !password || !birthDate) {
            Logger.warn("⚠️ ADMIN_* env o'zgaruvchilari to'liq emas, SuperAdmin seeder o'tkazib yuborildi")
            return
        }

        const exists = await this.prisma.staffs.findUnique({ where: { phone } })

        if (exists) {
            Logger.log("✅SuperAdmin is Already Exists ")
            return
        }

        const hashedPass = await argon.hash(password)

        await this.prisma.staffs.create({
            data : {
                name,
                phone,
                password : hashedPass,
                email,
                birth_date : new Date(birthDate),
                role : "SUPER_ADMIN",
                gender  : this.config.get<string>("ADMIN_GENDER") === "FEMALE" ? "FEMALE" : "MALE",
                branch_id : null
                
            }
        })
        Logger.log("✅ SuperAdmin is created ")
    }
}
