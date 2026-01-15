import { BadRequestException } from '@nestjs/common';
import { isObject } from '../utils/common.utils';

export const toInteger = (input: string | Object) => {
  let value: string | boolean | Object = input;

  if (isObject(input)) {
    value = input['value'];
  }

  if (!Number.isSafeInteger(+value)) {
    throw new BadRequestException('Value is unsupportable number');
  }

  if (+value < -2147483647 || +value > 2147483647) {
    throw new BadRequestException(
      'Value must be integer(-2147483647 ... +2147483647)',
    );
  }

  return +value;
};
