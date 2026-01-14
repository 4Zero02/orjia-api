import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AtleticaDTO } from './dtos/atletica';

@Injectable()
export class AtleticaService {
    constructor(private prismaService: PrismaService) {}

    create(createAtleticaDto: AtleticaDTO) {
        return 'Essa ação cria uma nova atlética';
    }

    getHello(): string {
        return 'Hello World!';
    }

    async findAll() {
        const atleticas = await this.prismaService.atletica.findMany();
        return atleticas;
    }
}