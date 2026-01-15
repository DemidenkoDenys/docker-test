import { BadRequestException } from '@nestjs/common';
import {
  isObject,
  registerDecorator,
  ValidationOptions,
} from 'class-validator';

export function NotEmpty(property?: string, options?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'NotEmpty',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [property],
      options,
      validator: {
        validate(value: Object | any[]) {
          if (isObject(value) && !Object.keys(value)?.length) {
            throw new BadRequestException('Body should not be empty');
          }
          if (Array.isArray(value) && !value?.length) {
            throw new BadRequestException('Body should not be empty');
          }
          return true;
        },
      },
    });
  };
}
