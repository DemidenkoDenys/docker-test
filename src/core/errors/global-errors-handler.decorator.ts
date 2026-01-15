import { Prisma } from '@prisma/client';
import { ErrorMessages } from './error-handlers.model';
import { handlePrismaError } from './global-error.handlers';

export const GlobalErrorsHandlerDecorator = (
  target: Object,
  propertyKey: string,
  descriptor: PropertyDescriptor,
) => {
  const method = descriptor.value;
  const errorMessages: ErrorMessages = target['errors'] ?? {};
  const methodMessages = errorMessages[propertyKey] ?? {};

  if (!method.name || !method.name.includes('_')) {
    descriptor.value = function (...args: any[]) {
      const Method = method.apply(this, args);

      return Method.catch
        ? Method.catch((error: Prisma.PrismaClientKnownRequestError) =>
            handlePrismaError(error, methodMessages),
          )
        : Method;
    };
  }
};
