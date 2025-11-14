import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, FilterQuery, Types } from 'mongoose';
import { Registro, RegistroDocument } from './registro.schema';
import { CreateRegistroDto } from './create-registro.dto';
import { FiltroRegistroDto } from './filtro-registro.dto';

@Injectable()
export class RegistrosService {
  constructor(@InjectModel(Registro.name) private registroModel: Model<RegistroDocument>) {}

  create(dto: CreateRegistroDto) {
    return this.registroModel.create({
      usuarioNome: dto.usuarioNome,
      pontoId: new Types.ObjectId(dto.pontoId),
      tipoResiduo: dto.tipoResiduo,
      data: new Date(dto.data),
    });
  }

  async findAll(filtros: FiltroRegistroDto) {
    const q: FilterQuery<Registro> = {};
    if (filtros.pontoId) q.pontoId = new Types.ObjectId(filtros.pontoId);
    if (filtros.tipoResiduo) q.tipoResiduo = filtros.tipoResiduo;
    if (filtros.usuarioNome) q.usuarioNome = { $regex: filtros.usuarioNome, $options: 'i' };

    if (filtros.dataInicio || filtros.dataFim) {
      q.data = {};
      if (filtros.dataInicio) q.data.$gte = new Date(filtros.dataInicio);
      if (filtros.dataFim) q.data.$lte = new Date(filtros.dataFim);
    }

    return this.registroModel.find(q).lean();
  }

  countAll() {
    return this.registroModel.countDocuments();
  }

  distinctUsuarios() {
    return this.registroModel.distinct('usuarioNome');
  }

  // Estatísticas para /relatorio
  async topLocal() {
    const res = await this.registroModel.aggregate([
      { $group: { _id: '$pontoId', total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 1 }
    ]);
    return res[0] || null;
  }

  async tipoMaisFrequente() {
    const res = await this.registroModel.aggregate([
      { $group: { _id: '$tipoResiduo', total: { $sum: 1 } } },
      { $sort: { total: -1 } },
      { $limit: 1 }
    ]);
    return res[0] || null;
  }

  async mediaUltimos30Dias() {
    const hoje = new Date();
    const inicio = new Date(hoje);
    inicio.setDate(hoje.getDate() - 29); // inclui hoje
    const res = await this.registroModel.aggregate([
      { $match: { data: { $gte: inicio, $lte: hoje } } },
      { $group: { _id: { $dateToString: { format: '%Y-%m-%d', date: '$data' } }, total: { $sum: 1 } } },
      { $group: { _id: null, media: { $avg: '$total' } } }
    ]);
    return res[0]?.media || 0;
  }

  async totalMes(mesBase: Date) {
    const inicio = new Date(mesBase.getFullYear(), mesBase.getMonth(), 1);
    const fim = new Date(mesBase.getFullYear(), mesBase.getMonth() + 1, 0, 23, 59, 59, 999);
    return this.registroModel.countDocuments({ data: { $gte: inicio, $lte: fim } });
  }
}
