import type { AuditRepository } from './queue';

type Value = string | number;

/** The part of the D1 binding used here. */
export interface Database {
  prepare(sql: string): {
    bind(...values: Value[]): {
      all<Row>(): Promise<{ results: Row[] }>;
      run(): Promise<{ meta: { changes: number } }>;
    };
  };
}

export function createAuditRepository(database: Database): AuditRepository {
  return {
    async hasHost(host) {
      const { results } = await database
        .prepare('SELECT 1 AS found FROM audit_requests WHERE host = ?')
        .bind(host)
        .all();
      return results.length > 0;
    },
    async takenSlots(month) {
      const { results } = await database
        .prepare('SELECT slot FROM audit_requests WHERE month = ?')
        .bind(month)
        .all<{ slot: number }>();
      return results.map(({ slot }) => slot);
    },
    async insert(row) {
      const { meta } = await database
        .prepare(
          `INSERT INTO audit_requests
             (host, month, slot, name, company, email, locale, marketing, created_at)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT DO NOTHING`,
        )
        .bind(
          row.host,
          row.month,
          row.slot,
          row.name,
          row.company,
          row.email,
          row.locale,
          Number(row.marketing),
          row.createdAt.toISOString(),
        )
        .run();
      return meta.changes === 1;
    },
    async remove(host) {
      await database.prepare('DELETE FROM audit_requests WHERE host = ?').bind(host).run();
    },
  };
}
