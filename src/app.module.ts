import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { CentersModule } from './modules/centers/centers.module';
import { UserSeeder } from './core/seed/user.seeder';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, CentersModule],
  providers: [UserSeeder],
})
export class AppModule {}
