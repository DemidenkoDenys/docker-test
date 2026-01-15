import { sample } from 'lodash';

export const sampleBy = <T>(values: Array<T>, comparer) => {
  let valuesCopy = [...values];
  const value = sample(valuesCopy);

  if (!valuesCopy.length) {
    return null;
  }

  if (comparer(value)) {
    return value;
  } else {
    return sampleBy(
      valuesCopy.filter((v) => v !== value),
      comparer
    );
  }
};
