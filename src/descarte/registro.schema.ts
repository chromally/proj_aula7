import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type RegistroDocument = Registro & Document;

@Schema({ timestamps: true })
export class Registro {
  @Prop({ required: true })
  usuarioNome: string;

  @Prop({ type: Types.ObjectId, ref: 'Ponto', required: true })
  pontoId: Types.ObjectId;

  @Prop({ required: true, enum: ['plastico','papel','organico','eletronico','vidro'] })
  tipoResiduo: 'plastico' | 'papel' | 'organico' | 'eletronico' | 'vidro';

  @Prop({ required: true })
  data: Date;
}

export const RegistroSchema = SchemaFactory.createForClass(Registro);
