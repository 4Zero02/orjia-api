import { Module } from '@nestjs/common';
import { AtleticaController } from './atletica.controller.js';
import { AtleticaService } from './atletica.service.js';

@Module({
  controllers: [AtleticaController],
  providers: [AtleticaService]
})
export class AtleticaModule {}
