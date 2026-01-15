import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { toBoolean } from 'src/shared/transformers/boolean.transform';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Language } from '@prisma/client';
import { NotEmpty } from '../validators/not-empty.validator';
import { HeaderUserIdQuery } from 'src/modules/user/dto/header-user-id.query';

export class WordSearchQuery extends HeaderUserIdQuery {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({
    type: String,
    example: 'abc',
    nullable: false,
    required: true,
    description: 'Text to search in words',
  })
  text: string;

  @IsEnum(Language)
  @NotEmpty()
  @Transform(toBoolean)
  @ApiProperty({
    enum: Language,
    default: true,
    nullable: false,
    required: true,
    description: 'language to search word of',
  })
  language: Language;

  @IsOptional()
  @Transform(toBoolean)
  @ApiProperty({
    default: true,
    nullable: true,
    required: false,
    description:
      'Search exact word as entered text (required to be true when 1 or 2 symbols search)',
  })
  exact?: boolean;

  @IsOptional()
  @Transform(toBoolean)
  @ApiProperty({
    default: false,
    nullable: true,
    required: false,
    description:
      'Searching text should be in the beginning of the word (if not exact search)',
  })
  startFrom?: boolean;
}
