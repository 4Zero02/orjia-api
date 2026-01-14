import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AtleticaModule } from './atletica/atletica.module';
import { PrismaService } from './prisma/prisma.service';
import { PrismaModule } from './prisma/prisma.module';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true
  }), AtleticaModule, PrismaModule
],
  controllers: [],
})
export class AppModule {}
