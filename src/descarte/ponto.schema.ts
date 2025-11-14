import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type PontoDocument = Ponto & Document;

@Schema({ timestamps: true })
export class Ponto {
  @Prop({ required: true })
  nomeLocal: string;

  @Prop({ required: true })
  bairro: string;

  @Prop({ required: true, enum: ['publico', 'privado'] })
  tipoLocal: 'publico' | 'privado';

  @Prop({ type: [String], default: [] })
  categorias: string[]; // ex.: ['plastico','papel','organico','eletronico','vidro']

  @Prop({ required: true, type: Number, min: -90, max: 90 })
  lat: number;

  @Prop({ required: true, type: Number, min: -180, max: 180 })
  lng: number;
}

export const PontoSchema = SchemaFactory.createForClass(Ponto);
