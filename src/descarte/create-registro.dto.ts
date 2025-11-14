import { IsDateString, IsEnum, IsMongoId, IsNotEmpty, IsString } from 'class-validator';

export class CreateRegistroDto {
  @IsString() @IsNotEmpty()
  usuarioNome: string;

  @IsMongoId()
  pontoId: string;

  @IsEnum(['plastico','papel','organico','eletronico','vidro'] as const)
  tipoResiduo: 'plastico' | 'papel' | 'organico' | 'eletronico' | 'vidro';

  @IsDateString()
  data: string; // ISO date
}
