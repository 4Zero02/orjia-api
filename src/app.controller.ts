import {
  Controller,
  Get,
  Param,
  Post,
  Body,
  Put,
  Delete,
} from '@nestjs/common';
import { AtleticaService } from './atletica/atletica.service';

@Controller()
export class AppController {
  constructor(
    private readonly atleticaService: AtleticaService,
  ) {}

  @Get()
  getHello(): string {
    return this.atleticaService.getHello();
  }
}