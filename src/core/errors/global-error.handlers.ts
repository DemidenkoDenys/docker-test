import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaErrorCodes } from './prisma-error-code.enum';
import { ErrorHandlers } from './error-handlers.model';

const { NotFound, ForeignKey, UniqueKey, Unknown } = PrismaErrorCodes;

export const handlePrismaError = (
  error: Prisma.PrismaClientKnownRequestError,
  handlers: ErrorHandlers,
) => {
  const prismaCause = error.meta?.cause;

  if (error.code === NotFound) {
    throw new NotFoundException(
      handlers[NotFound] ?? prismaCause ?? 'Item not found',
      'ItemNotFound',
    );
  }

  if (error.code === ForeignKey) {
    throw new NotFoundException(
      handlers[ForeignKey] ?? prismaCause ?? 'Relation not found',
      'RelationNotFound',
    );
  }

  if (error.code === UniqueKey) {
    throw new BadRequestException(
      handlers[UniqueKey] ?? prismaCause ?? 'Data provided is not unique',
      'DataNotUnique',
    );
  }

  if (!error.code && handlers.custom) {
    if (typeof handlers.custom[Unknown] === 'function') {
      throw new BadRequestException(handlers.custom[Unknown](error));
    }
    throw new BadRequestException(handlers.custom[Unknown]);
  }

  throw new BadRequestException(error['response'] ?? { error });
};
