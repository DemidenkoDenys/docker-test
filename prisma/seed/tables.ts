import { Prisma } from '@prisma/client';

// IMPORTANT - tables must be in exact order to seed correctly based on relations
// IMPORTANT - these tables using to backup data
export const tables: Prisma.ModelName[] = [
  Prisma.ModelName.User,
];

export const entryPointModels: Record<(typeof tables)[number], boolean | number> = {
  [Prisma.ModelName.User]: true,
};
