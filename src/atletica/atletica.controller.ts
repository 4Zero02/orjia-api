import { Body, Controller, Get, Post } from '@nestjs/common';
import type { AtleticaDTO } from './dtos/atletica';
import { AtleticaService } from './atletica.service';

@Controller('atletica')
export class AtleticaController {
    constructor(private readonly atleticaService: AtleticaService) {}

    @Post('adicionar')
    create(@Body() createAtleticaDto: AtleticaDTO) {
        return this.atleticaService.create(createAtleticaDto);
    }

    @Get()
    findAll() {
        return this.atleticaService.findAll();
    }
}