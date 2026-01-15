import { HttpException, HttpStatus } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { entryPointModels } from 'prisma/seed/tables';
import { findNestedByKeys } from 'src/shared/utils/object.utils';
import { includeSubs } from 'src/shared/utils/string.utils';

const Reject = (message: string) => Promise.reject(new HttpException(message, HttpStatus.FORBIDDEN));

export const validatePrismaParams = (params: any): Promise<HttpException> | true => {
  const { action, args, model } = params;

  // TODO - handle sql query to check userId condition
  if (action === 'queryRaw') {
    return true;
  }

  if (!entryPointModels[model]) {
    return Reject(`Model ${model} is fobidden as entry point`);
  }

  if (model === Prisma.ModelName.User) {
    if (action.includes('find') && !args.where?.id && !args.where?.username) {
      return Reject(`Query ${model} must contain where condition by id`);
    }
  } else {
    if (action.includes('find') && !includeSubs(args, 'where', 'userId') && !includeSubs(args, 'where', 'id_userId')) {
      return Reject(`Find ${model} must contain { where: { userId: ID } }`);
    }

    if (action.includes('create') && !findNestedByKeys(args, ['data', 'user'])) {
      return Reject(`Create ${model} not include { connect: { user: { id: ID } } }`);
    }

    if (action.includes('update') && !findNestedByKeys(args, ['where', 'userId'])) {
      return Reject(`Update ${model} not contain { where: { userId: ID } }`);
    }
  }

  return true;
};
