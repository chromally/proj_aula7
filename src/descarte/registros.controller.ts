import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { RegistrosService } from './registros.service';
import { CreateRegistroDto } from './create-registro.dto';
import { FiltroRegistroDto } from './filtro-registro.dto';

@Controller('registros')
export class RegistrosController {
  constructor(private readonly service: RegistrosService) {}

  @Post()
  create(@Body() dto: CreateRegistroDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll(@Query() filtros: FiltroRegistroDto) {
    return this.service.findAll(filtros);
  }
}
