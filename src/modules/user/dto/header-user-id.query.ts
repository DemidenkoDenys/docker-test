import { Transform } from 'class-transformer';
import { IsOptional } from 'class-validator';
import { toInteger } from 'src/shared/transformers/integer.transform';

export class HeaderUserIdQuery {
  @Transform(toInteger)
  @IsOptional()
  userId: number;
}
