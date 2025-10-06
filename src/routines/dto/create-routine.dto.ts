import { IsString, IsOptional } from 'class-validator';

export class CreateRoutineDto {
  @IsString()
  name: string;

  @IsOptional()
  schedule?: { [day: string]: number[] };
}
