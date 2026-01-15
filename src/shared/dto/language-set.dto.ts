import { ApiProperty } from '@nestjs/swagger';
import { Language } from '@prisma/client';
import { IsOptional, IsString, isObject } from 'class-validator';

export class LanguageSet<T = string> {
  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    example: 'English word or sentence',
    required: false,
    nullable: true,
    description: 'English word or sentence',
  })
  english?: T;

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    example: 'Русское слово или предложение',
    required: false,
    nullable: true,
    description: 'Russian word or sentence',
  })
  russian?: T;

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    example: 'Українське слово чи речення',
    required: false,
    nullable: true,
    description: 'Ukrainian word or sentence',
  })
  ukraine?: T;

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    example: 'Deutsches Wort oder Satz',
    required: false,
    nullable: true,
    description: 'German word or sentence',
  })
  deutsch?: T;

  static isLanguageSet = (languageSet: any) => {
    return (
      isObject(languageSet) &&
      Object.keys(languageSet).length > 1 &&
      Object.keys(languageSet).every((key) => Language[key])
      // Object.values(languageSet).every(isNotEmptyString) // value of language set allowed to be any T type
    );
  };
}
