import { from, concatMap, Observable, toArray } from 'rxjs';

export const runSequentially = (
  operators: (() => Promise<void>)[],
): Observable<any> => {
  return from(operators).pipe(
    concatMap((operator) => operator()),
    toArray(),
  );
};

// Alternative implementation of runSequentially
// async function truncate() {
//   tables.reverse().map(toLower).reduce(async (truncatePreviousTable, table) => {
//     await truncatePreviousTable;
//     return seedTable(table, table, null, true);
//   }, Promise.resolve());
// }
