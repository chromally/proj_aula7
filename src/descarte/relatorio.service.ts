import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Ponto, PontoDocument } from './ponto.schema';
import { RegistrosService } from './registros.service';

@Injectable()
export class RelatorioService {
  constructor(
    @InjectModel(Ponto.name) private pontoModel: Model<PontoDocument>,
    private readonly registrosService: RegistrosService,
  ) {}

  async resumo() {
    const now = new Date();
    const [topLocalAgg, tipoFreqAgg, media30, usuarios, totalPontos, totalAtualMes, totalMesAnterior] = await Promise.all([
      this.registrosService.topLocal(),
      this.registrosService.tipoMaisFrequente(),
      this.registrosService.mediaUltimos30Dias(),
      this.registrosService.distinctUsuarios(),
      this.pontoModel.countDocuments(),
      this.registrosService.totalMes(now),
      this.registrosService.totalMes(new Date(now.getFullYear(), now.getMonth() - 1, 1)),
    ]);

    let localMaisRegistros = null as null | { id: string; nomeLocal: string; total: number };
    if (topLocalAgg?._id) {
      const ponto = await this.pontoModel.findById(topLocalAgg._id).lean();
      if (ponto) {
        localMaisRegistros = { id: ponto._id.toString(), nomeLocal: ponto.nomeLocal, total: topLocalAgg.total };
      }
    }

    const tipoResiduoMaisFrequente = tipoFreqAgg ? { tipo: tipoFreqAgg._id, total: tipoFreqAgg.total } : null;

    let percentual = null as null | number;
    if (totalMesAnterior > 0) {
      percentual = ((totalAtualMes - totalMesAnterior) / totalMesAnterior) * 100;
    } else if (totalAtualMes > 0) {
      percentual = 100;
    } else {
      percentual = 0;
    }

    return {
      localMaisRegistros,
      tipoResiduoMaisFrequente,
      mediaDescartesPorDiaUltimos30Dias: Number(media30.toFixed(2)),
      numeroTotalUsuarios: usuarios.length,
      totalPontosDescarte: totalPontos,
      variacaoPercentualComparadoMesAnterior: Number(percentual.toFixed(2)),
    };
  }
}
