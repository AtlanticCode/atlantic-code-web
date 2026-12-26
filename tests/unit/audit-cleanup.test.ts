import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { createTestDatabase } from './audit-database';

/** The monthly cleanup, taken from the guide so that what gets run by hand is what is tested. */
function cleanupStatements(): string[] {
  const guide = readFileSync(new URL('../../docs/CLOUDFLARE_SETUP.md', import.meta.url), 'utf8');
  const block = /```sql\n(DELETE FROM audit_requests[^`]+)```/.exec(guide)?.[1] ?? '';
  return block.split(';').filter((statement) => statement.trim());
}

it('deletes audit data one year after the delivery, or after the month if never delivered', async () => {
  const database = createTestDatabase();
  const rows = [
    // host, months since the assigned month, delivery, marketing
    ['late-delivery.es', 14, '-11 months', 0],
    ['delivered-long-ago.es', 14, '-13 months', 0],
    ['one-year-today.es', 12, '-1 year', 0],
    ['never-delivered-old.es', 13, null, 0],
    ['never-delivered-recent.es', 12, null, 0],
    ['news-old.es', 14, '-13 months', 1],
    ['news-late-delivery.es', 14, '-11 months', 1],
  ] as const;
  for (const [index, [host, monthsAgo, delivered, marketing]] of rows.entries()) {
    const deliveredAt = delivered ? `date('now', '${delivered}')` : 'NULL';
    await database
      .prepare(
        `INSERT INTO audit_requests
           (host, month, slot, company, email, locale, marketing, created_at, delivered_at)
         VALUES (?, strftime('%Y-%m', 'now', 'start of month', ?), ?, 'Tienda', 'ana@example.com',
           'es', ?, '', ${deliveredAt})`,
      )
      .bind(host, `-${String(monthsAgo)} months`, index + 1, marketing)
      .run();
  }

  const statements = cleanupStatements();
  expect(statements).toHaveLength(2);
  for (const statement of statements) await database.prepare(statement).bind().run();

  const { results } = await database
    .prepare('SELECT host, company FROM audit_requests ORDER BY slot')
    .bind()
    .all<{ host: string; company: string }>();
  expect(results.map(({ host, company }) => [host, company])).toEqual([
    ['late-delivery.es', 'Tienda'],
    ['never-delivered-recent.es', 'Tienda'],
    ['news-old.es', ''],
    ['news-late-delivery.es', 'Tienda'],
  ]);
});
