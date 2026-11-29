import { Module } from '@nestjs/common';

import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { CentersModule } from './modules/centers/centers.module';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),PrismaModule, CentersModule]
})
export class AppModule {}
