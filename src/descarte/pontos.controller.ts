import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { PontosService } from './pontos.service';
import { CreatePontoDto } from './create-ponto.dto';
import { UpdatePontoDto } from './update-ponto.dto';

@Controller('pontos')
export class PontosController {
  constructor(private readonly service: PontosService) {}

  @Post()
  create(@Body() dto: CreatePontoDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdatePontoDto) {
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
