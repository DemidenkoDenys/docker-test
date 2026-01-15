import { PrismaClient } from '@prisma/client';
import { LogState } from '../enums/log.enums';
import { log } from './log.utils';

const prisma = new PrismaClient();

const logSeedFail = (table: string, e) =>
  log(`[SEED] ${table} seed failed: \n ${e}`, LogState.Fail);

const logSeedSuccess = (table: string) =>
  log(`[SEED] ${table} seeded successfully`, LogState.Success);

const logTruncateFail = (table: string, e) =>
  log(`[TRUNCATE] ${table} truncate failed: \n ${e}`, LogState.Fail);

const logTruncateSuccess = (table: string) =>
  log(`[TRUNCATE] ${table} truncated successfully`, LogState.Success);

export const seedTable = async <I>(
  table: string,
  controller: keyof PrismaClient,
  items: Array<I>,
) => {
  const operator = prisma[controller] as any;

  return prisma
    .$transaction(items.map((data) => operator.create({ data })))
    .then(() => logSeedSuccess(table))
    .catch((error) => logSeedFail(table, error));
};

export const truncateTable = async <I>(table: string) => {
  return prisma
    .$executeRawUnsafe(`TRUNCATE "${table}" RESTART IDENTITY CASCADE;`)
    .then(() => logTruncateSuccess(table))
    .catch((error) => logTruncateFail(table, error));
};
