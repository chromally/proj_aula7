import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Ponto, PontoSchema } from './ponto.schema';
import { Registro, RegistroSchema } from './registro.schema';
import { PontosService } from './pontos.service';
import { RegistrosService } from './registros.service';
import { RelatorioService } from './relatorio.service';
import { PontosController } from './pontos.controller';
import { RegistrosController } from './registros.controller';
import { RelatorioController } from './relatorio.controller';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Ponto.name, schema: PontoSchema },
      { name: Registro.name, schema: RegistroSchema },
    ]),
  ],
  controllers: [PontosController, RegistrosController, RelatorioController],
  providers: [PontosService, RegistrosService, RelatorioService],
})
export class DescarteModule {}
