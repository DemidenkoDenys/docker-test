import { seedTable } from '../../src/shared/utils/seed.utils';

const seedTables: Array<[string, Array<any>]> = [];

async function seed() {
  const seedTables$ = seedTables.map(
    ([table, data]: any) =>
      () =>
        seedTable(table, table, data),
  );
}

seed();
