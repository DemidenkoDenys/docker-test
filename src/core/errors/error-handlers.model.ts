import { HttpStatus } from '@nestjs/common/enums';
import { ApiProperty } from '@nestjs/swagger';
import { PrismaErrorCodes } from './prisma-error-code.enum';

type DefaultServiceType = Record<string, string>;

export type ErrorHandlers = Partial<
  Record<PrismaErrorCodes, string> & {
    custom: Record<string, (error?: any) => string | string>;
  }
>;

export type ErrorMessages<S = DefaultServiceType> = Partial<
  Record<keyof S, ErrorHandlers>
>;

export class ErrorMessage {
  @ApiProperty({
    example: 404,
    description: 'Standart HTTP error status',
  })
  statusCode: HttpStatus;

  @ApiProperty({
    example: 'Item not found',
    description: 'Information about error',
  })
  message: string;

  @ApiProperty({
    example: 'ItemNotFound',
    description: 'Error code that allow identify or specify particular error',
  })
  error: string;
}
