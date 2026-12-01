import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { PrismaService } from "../database/prisma.sercvice";
import argon from "argon2";


@Injectable()
export class UserSeeder implements OnModuleInit {
    constructor(private readonly prisma: PrismaService) { }



    async onModuleInit() {
        const exists = await this.prisma.staffs.findUnique({ where: { phone: "+998779781707" } })

        if (exists) {
            Logger.log("✅SuperAdmin is Already Exists ")
            return
        }

        const hashedPass = await argon.hash("Abbos07()")

        await this.prisma.staffs.create({
            data : {
                name : "Abbos",
                phone  : "+998779781707",
                password : hashedPass,
                email: "abbossoybnazarov66@gmail.com", 
                birth_date : new Date('2007-07-28'),
                role : "SUPER_ADMIN",
                gender  : "MALE",
                branch_id : null
                
            }
        })
        Logger.log("✅ SuperAdmin is Created ")
    }
}