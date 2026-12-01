import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { CentersModule } from './modules/centers/centers.module';
import { UserSeeder } from './core/seed/user.seeder';
import { AuthModule } from './modules/auth/auth.module';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), PrismaModule, AuthModule,CentersModule, AuthModule],
  providers: [UserSeeder],
})
export class AppModule {}
