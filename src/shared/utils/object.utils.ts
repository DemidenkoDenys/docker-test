import { some, forEach, flatten } from 'lodash';
import { isDefined } from './boolean.utils';

export const filterByValue = (object, comparer = (value) => !!value) => {
  const copy = { ...object };

  forEach(copy, (value, key) => {
    if (comparer(value)) {
      delete copy[key];
    }
  });

  return copy;
};

export const findValue = (object, comparer) => {
  let returnValue = null;

  forEach(object, (value) => {
    if (comparer(value)) {
      returnValue = value;
    }
  });

  return returnValue;
};

export const someValue = (
  object: Object,
  comparer = (value: any) => !!value,
) => {
  if (!isObject(object)) {
    return false;
  }
  return some(object, (value: any) => comparer(value));
};

export const isObject = (value: unknown): boolean => {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
};

export const findByKey = (
  object: Record<string, any>,
  targetKey: string,
): any => {
  for (const key in object) {
    const value = object[key];

    if (key === targetKey) {
      return value;
    }

    if (isObject(value) && isDefined(value)) {
      return findByKey(value, targetKey);
    }
  }
};

export const findNestedByKeys = (
  object: Record<string, any>,
  ...properties: string[] | string[][]
): any => {
  const keys = flatten(properties);

  if (keys.length && isObject(object)) {
    const value = findByKey(object, keys[0]);
    return findNestedByKeys(value, keys.slice(1));
  } else {
    return object;
  }
};

export const findAllByKey = (
  object: Record<string, any>,
  targetKey: string,
) => {
  const results = [];

  function search(obj: Record<string, any>) {
    for (const key in obj) {
      const value = obj[key];

      if (key === targetKey) {
        results.push(value);
      }

      if (isObject(value) && isDefined(value)) {
        search(value);
      }
    }
  }

  search(object);

  return results;
};

export const findAllNestedByKeys = (
  src: Record<string, any> | Array<Record<string, any>>,
  ...properties: string[] | string[][]
): any => {
  const objects = Array.isArray(src) ? src : isObject(src) ? [src] : [];
  const keys = flatten(properties).map(isDefined);

  const results = objects.map((object) => {
    if (keys.length && isObject(object)) {
      const value = findAllByKey(object, keys[0]);
      return findAllNestedByKeys(value, keys.slice(1));
    }

    return object;
  });

  return flatten(results).map(isDefined);
};
