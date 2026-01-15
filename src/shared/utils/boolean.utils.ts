export const isExist = (value: any): boolean => {
  return Boolean(value);
};

export const isDefined = (value: any): boolean => {
  return value !== null && value !== undefined;
};

export const isNotDefined = (value: any): boolean => {
  return !isDefined(value);
};

export const isTrue = (value: any): boolean => {
  return value === true;
};

export const isFalse = (value: any): boolean => {
  return value === false;
};

export const toggleTriState = (value: boolean) => {
  if (value === true) {
    return false;
  }

  if (value === false) {
    return null;
  }

  if (!isDefined(value)) {
    return true;
  }

  return null;
};

export const tossUp = (percentage = 0.5): boolean => {
  return Math.random() < percentage;
}
