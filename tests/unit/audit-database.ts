import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import type { Database } from '../../src/server/audits/repository';

/** An in-memory SQLite with the real migration, shaped like the D1 binding. */
export function createTestDatabase(): Database {
  const sqlite = new DatabaseSync(':memory:');
  sqlite.exec(
    readFileSync(new URL('../../migrations/0001_audit_requests.sql', import.meta.url), 'utf8'),
  );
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
