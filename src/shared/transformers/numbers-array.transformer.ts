import { map } from 'lodash';
import { isObject } from 'class-validator';
import { toInteger } from './integer.transform';

export const toNumberArray = (input: string[] | number[] | Object) => {
  let values = [];

  if (isObject(input)) {
    values = input['value'];
  }

  if (typeof values === 'number') {
    values = [values];
  }

  if (typeof values === 'string' && !Number.isNaN(+values)) {
    values = [toInteger(values)];
  }

  if (!Array.isArray(values)) {
    return [];
  }

  return map(values, toInteger);
};
