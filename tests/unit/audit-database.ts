import { readdirSync, readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import type { Database } from '../../src/server/audits/repository';

const MIGRATIONS = new URL('../../migrations/', import.meta.url);

/** An in-memory SQLite with the real migrations, shaped like the D1 binding. */
export function createTestDatabase(): Database {
  const sqlite = new DatabaseSync(':memory:');
  for (const file of readdirSync(MIGRATIONS).sort()) {
    sqlite.exec(readFileSync(new URL(file, MIGRATIONS), 'utf8'));
  }
  return {
    prepare: (sql) => ({
      bind: (...values) => ({
        all: <Row>() =>
          Promise.resolve({ results: sqlite.prepare(sql).all(...values) as unknown as Row[] }),
        run: () =>
          Promise.resolve({
            meta: { changes: Number(sqlite.prepare(sql).run(...values).changes) },
          }),
      }),
    }),
  };
}
