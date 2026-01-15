import { USER } from '../../src/modules/user/user.constants';
import { truncateTable } from '../../src/shared/utils/seed.utils';
import { runSequentially } from '../../src/shared/utils/rxjs.utils';

const allTables = [USER];

export function truncate(tables?: Array<string>) {
  const truncateTables = tables ?? allTables;
  return runSequentially(truncateTables.map((table: any) => () => truncateTable(table)));
}
