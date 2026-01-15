import { isDefined, isNumber, isString } from 'class-validator';
import { toNumber, map, keyBy, mapValues, min, forEach } from 'lodash';

export const getArray = (size: number = 1, fillValue?: any): any[] => {
  return new Array(size).fill(fillValue ?? null);
};

export const getLength = (array: any[] | string): number => {
  return Array.isArray(array) || typeof array === 'string' ? array.length : null;
};

export const validateNumbersArray = (array: any[]): any[] | null => {
  if (!array) {
    return null;
  }

  const notNumbersArray = array.filter((id) => isNaN(+id));

  if (!notNumbersArray?.length) {
    return null;
  }

  return notNumbersArray;
};

/**
 * @description - populate array with sequential numbers
 * @example
 *    getNumbersArray(5) => [1, 2, 3, 4, 5];
 *    getNumbersArray(5, true) => [0, 1, 2, 3, 4];
 */
export const getNumbersArray = (length: number, fromZero?: boolean): Array<number> => {
  const operator = fromZero ? (_, i) => i : (_, i) => i + 1;
  return Array.from({ length }, operator);
};

export const toNumbersArray = (values: string[] | number[]): number[] => {
  return map(values, toNumber).filter(isNumber);
};

export const getLast = <T>(array: T[], defaultValue?: any): T => {
  if (!array?.length) {
    return defaultValue ?? null;
  }
  const lastItem = array[array?.length - 1];
  return lastItem ?? defaultValue ?? null;
};

export const updateLastBy = <T>(array: T[], handle: (item: T) => T): T[] => {
  if (!Array.isArray(array)) {
    return array;
  }
  const lastIndex = array.length - 1;
  return array.map((item, index) => (index === lastIndex ? handle(item) : item));
};

export const getBeforeLast = <T>(array: T[]): T => {
  if (!array?.length) {
    return null;
  }
  const beforeLastItem = array[array?.length - 2];
  return beforeLastItem ? { ...beforeLastItem } : null;
};

export const getNextItemLoop = <T>(array: T[], currentIndex = 0): T => {
  const nextIndex = currentIndex + 1 === array.length ? 0 : currentIndex + 1;
  return array[nextIndex];
};

export const arraySanitizer = <T>(value: T | T[]): T[] => {
  return (Array.isArray(value) ? value : [value]).filter(isDefined);
};

/**
 * Transforms array to object with properties as value of "key" property
 * arrayToObject([                        {
 *  { id: 'A', name: 'John' },    ->        A: { id: 1, name: 'John' },
 *  { id: 2, name: 'Mary' }                 2: { id: 2, name: 'Mary' },
 * ], 'id');                              }
 */
export const arrayToObject = <T, R = any>(array: Array<T>, key?: keyof T, valueKey?: keyof T): Partial<Record<string, T | R>> => {
  if (!array || !Array.isArray(array)) {
    return {};
  }
  return array.reduce((acc, col, index) => {
    if (!col) return acc;
    const arrayProperty = key && key in (col as any) ? String(col[key]) : index.toString();
    return { ...acc, [arrayProperty]: valueKey ? col[valueKey] : col };
  }, {});
};

export const keyByWith = <T, R = any>(array: Array<T>, key: string, accessor: ((item: T) => T) | string = (item) => item): Record<string, T | R> => {
  return mapValues(keyBy(array, key), (item) => (isString(accessor) ? item[accessor] : accessor(item)));
};

export const getRandomNumbers = (min: number, max: number, count: number, exceptions: number[] = []): number[] => {
  const numbers = new Set<number>();
  let counter = 0;

  while (numbers.size < Math.min(count, max) && counter < Math.min(count, max) * 10) {
    const randomNumber = Math.floor(Math.random() * (max - min)) + min;

    if (!exceptions.includes(randomNumber)) {
      numbers.add(randomNumber);
    }
    counter++;
  }

  return Array.from(numbers).sort((a, b) => a - b);
};

export const getRandomElements = <T>(array: Array<T>, amount: number = null, excluding = (e: T) => false): T[] => {
  const items = [];

  if (!array || !Array.isArray(array)) {
    return items;
  }

  const count = amount > array.length ? array.length : min([amount, array.length]);
  const indexes = getRandomNumbers(0, array.length, count);

  forEach(indexes, (index: number) => {
    if (!excluding(array[index])) {
      items.push(array[index]);
    }
  });

  return items;
};

export const mergeObjectsArray = (array: Array<Record<string, any>>): Record<string, any> => {
  return array.reduce((result, item) => {
    return { ...result, ...item };
  }, {});
};

export const cutRandom = (array: any[]) => {
  const index = Math.floor(Math.random() * (array.length - 1));
  return array.splice(index, 1)[0];
};

export const push = (array: any[], value: any): void => {
  if (!value) {
    return;
  }

  if (!array) {
    array = [];
  }

  if (Array.isArray(array)) {
    array.push(value);
  }
};
