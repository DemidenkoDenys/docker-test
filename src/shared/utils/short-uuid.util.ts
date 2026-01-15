export const generateShortUUID = (length = 8): string => {
  return Math.random()
    .toString(36)
    .slice(length * -1)
    .split('')
    .map((symb) => (Math.random() > 0.5 ? symb.toUpperCase() : symb))
    .join('');
};

export const generateUniqueShortUUIDs = (
  count = 100,
  length: number,
): string[] => {
  const uuidsMap = {};

  let totalGenerated = 0;

  do {
    const uuid = generateShortUUID(length);
    if (!uuidsMap[uuid]) {
      uuidsMap[uuid] = true;
      totalGenerated = totalGenerated + 1;
    }
  } while (totalGenerated !== count);

  return Object.keys(uuidsMap);
};
