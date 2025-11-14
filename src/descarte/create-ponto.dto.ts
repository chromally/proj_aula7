import { IsArray, IsEnum, IsLatitude, IsLongitude, IsNotEmpty, IsString } from 'class-validator';

export class CreatePontoDto {
  @IsString() @IsNotEmpty()
  nomeLocal: string;

  @IsString() @IsNotEmpty()
  bairro: string;

  @IsEnum(['publico','privado'] as const)
  tipoLocal: 'publico' | 'privado';

  @IsArray()
  categorias: string[];

  @IsLatitude()
  lat: number;

  @IsLongitude()
  lng: number;
}
