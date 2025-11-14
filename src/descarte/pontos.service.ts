import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Ponto, PontoDocument } from './ponto.schema';
import { CreatePontoDto } from './create-ponto.dto';
import { UpdatePontoDto } from './update-ponto.dto';

@Injectable()
export class PontosService {
  constructor(@InjectModel(Ponto.name) private pontoModel: Model<PontoDocument>) {}

  create(dto: CreatePontoDto) {
    return this.pontoModel.create(dto);
  }

  findAll() {
    return this.pontoModel.find().lean();
  }

  async findOne(id: string) {
    const found = await this.pontoModel.findById(id).lean();
    if (!found) throw new NotFoundException('Ponto não encontrado');
    return found;
  }

  async update(id: string, dto: UpdatePontoDto) {
    const updated = await this.pontoModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Ponto não encontrado');
    return updated;
  }

  async remove(id: string) {
    const res = await this.pontoModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Ponto não encontrado');
    return { deleted: true };
  }

  countAll() {
    return this.pontoModel.countDocuments();
  }
}
