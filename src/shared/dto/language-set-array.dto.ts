import { ApiProperty } from '@nestjs/swagger';
import { Language } from '@prisma/client';
import { mapValues } from 'lodash';
import { IsOptional, IsString, isObject } from 'class-validator';
import { isNotEmptyString } from '../utils/string.utils';

export class LanguageSetArray {
  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    isArray: true,
    example: 'English words or sentences',
    required: false,
    nullable: true,
    description: 'English words or sentences',
  })
  english?: string[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    isArray: true,
    example: 'Русское слово или предложение',
    required: false,
    nullable: true,
    description: 'Russian word or sentence',
  })
  russian?: string[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    isArray: true,
    example: 'Українське слово чи речення',
    required: false,
    nullable: true,
    description: 'Ukrainian word or sentence',
  })
  ukraine?: string[];

  @IsString()
  @IsOptional()
  @ApiProperty({
    type: String,
    isArray: true,
    example: 'Deutsches Wort oder Satz',
    required: false,
    nullable: true,
    description: 'German word or sentence',
  })
  deutsch?: string[];

  static isLanguageSetArray = (languageSetArray: any) => {
    return (
      isObject(languageSetArray) &&
      Object.keys(languageSetArray).length > 1 &&
      Object.keys(languageSetArray).every((key) => Language[key]) &&
      Object.values(languageSetArray).every(isNotEmptyString) &&
      Object.values(languageSetArray).every(Array.isArray)
    );
  };

  static getEmpty = (): LanguageSetArray => {
    return mapValues(Language, () => []);
  };
}
