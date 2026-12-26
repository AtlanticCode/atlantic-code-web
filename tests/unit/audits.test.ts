import { describe, expect, it } from 'vitest';
import { freeSlots, monthKey, reserveSlot } from '../../src/server/audits/queue';
import { createAuditRepository } from '../../src/server/audits/repository';
import { createTestDatabase } from './audit-database';

const NOW = new Date('2026-12-20T12:00:00Z');
const LIMITS = { perMonth: 5, queueMonths: 6 };
const details = (host: string) => ({
  host,
  company: 'Tienda',
  email: `ana@${host}`,
  locale: 'es',
  marketing: false,
});
const repository = () => createAuditRepository(createTestDatabase());

describe('audit queue', () => {
  it('uses the month in the Canary Islands and rolls over the year', () => {
    expect(monthKey(new Date('2026-06-30T23:30:00Z'))).toBe('2026-07');
    expect(monthKey(NOW, 1)).toBe('2027-01');
  });

  it('puts the sixth request in the following month', async () => {
    const store = repository();
    const months: unknown[] = [];
    for (let index = 0; index < 6; index += 1) {
      months.push(await reserveSlot(store, details(`web${String(index)}.es`), LIMITS, NOW));
    }
    expect(months.slice(0, 5)).toEqual(Array(5).fill({ status: 'reserved', month: '2026-12' }));
    expect(months[5]).toEqual({ status: 'reserved', month: '2027-01' });
    await expect(freeSlots(store, 5, NOW)).resolves.toBe(0);
  });

  it('accepts each website once', async () => {
    const store = repository();
    await reserveSlot(store, details('tienda.es'), LIMITS, NOW);
    await expect(reserveSlot(store, details('tienda.es'), LIMITS, NOW)).resolves.toEqual({
      status: 'duplicate',
    });
  });

  it('never gives two requests the same slot', async () => {
    const store = repository();
    const results = await Promise.all(
      Array.from({ length: 7 }, (_, index) =>
        reserveSlot(store, details(`web${String(index)}.es`), LIMITS, NOW),
      ),
    );
    expect(results.filter((r) => 'month' in r && r.month === '2026-12')).toHaveLength(5);
    expect(results.filter((r) => 'month' in r && r.month === '2027-01')).toHaveLength(2);
  });

  it('allows one pending request per email, even when sent at once', async () => {
    const store = repository();
    const same = (host: string) => ({ ...details(host), email: 'Ana@example.com' });
    const results = await Promise.all(
      ['a.es', 'b.es'].map((host) => reserveSlot(store, same(host), LIMITS, NOW)),
    );
    expect(results.map(({ status }) => status).sort()).toEqual(['duplicate', 'reserved']);
    await expect(reserveSlot(store, same('c.es'), LIMITS, NOW)).resolves.toEqual({
      status: 'duplicate',
    });
    const later = new Date('2027-01-15T12:00:00Z');
    await expect(reserveSlot(store, same('c.es'), LIMITS, later)).resolves.toMatchObject({
      status: 'reserved',
    });
  });

  it('says the queue is full and frees a removed slot', async () => {
    const store = repository();
    const limits = { perMonth: 1, queueMonths: 2 };
    await reserveSlot(store, details('a.es'), limits, NOW);
    await reserveSlot(store, details('b.es'), limits, NOW);
    await expect(reserveSlot(store, details('c.es'), limits, NOW)).resolves.toEqual({
      status: 'full',
    });
    await store.remove('a.es');
    await expect(freeSlots(store, 1, NOW)).resolves.toBe(1);
  });
});
