import { IsDateString, IsEnum, IsMongoId, IsOptional, IsString } from 'class-validator';

export class FiltroRegistroDto {
  @IsOptional() @IsMongoId()
  pontoId?: string;

  @IsOptional() @IsEnum(['plastico','papel','organico','eletronico','vidro'] as const)
  tipoResiduo?: 'plastico' | 'papel' | 'organico' | 'eletronico' | 'vidro';

  @IsOptional() @IsDateString()
  dataInicio?: string;

  @IsOptional() @IsDateString()
  dataFim?: string;

  @IsOptional() @IsString()
  usuarioNome?: string;
}
