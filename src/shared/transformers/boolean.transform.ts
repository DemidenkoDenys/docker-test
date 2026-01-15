import { isObject } from '../utils/common.utils';

export const toBoolean = (input: string | Object) => {
  let value: string | boolean | Object = input;

  if (isObject(input)) {
    value = input['value'];
  }

  if (value === true || value === 'true') {
    return true;
  }

  if (value === false || value === 'false') {
    return false;
  }

  return value;
};
