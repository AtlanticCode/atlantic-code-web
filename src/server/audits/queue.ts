import { SITE } from '../../config/site';

export interface AuditDetails {
  host: string;
  name: string;
  company: string;
  email: string;
  locale: string;
  marketing: boolean;
}

export type AuditRow = AuditDetails & { month: string; slot: number; createdAt: Date };

export interface AuditRepository {
  hasHost(host: string): Promise<boolean>;
  /** A request is pending while its month has not passed. */
  hasPending(email: string, fromMonth: string): Promise<boolean>;
  takenSlots(month: string): Promise<number[]>;
  /** False when the host or slot is taken, or the email has a request from `fromMonth` on. */
  insert(row: AuditRow, fromMonth: string): Promise<boolean>;
  remove(host: string): Promise<void>;
}

export interface AuditLimits {
  perMonth: number;
  queueMonths: number;
}

export type Reservation =
  { status: 'reserved'; month: string } | { status: 'duplicate' | 'pending' | 'full' };

/** "YYYY-MM" in the site's time zone, `offset` months ahead. */
export function monthKey(date: Date, offset = 0): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'numeric',
    timeZone: SITE.timeZone,
  }).formatToParts(date);
  const part = (type: string) => Number(parts.find((entry) => entry.type === type)?.value);
  return new Date(Date.UTC(part('year'), part('month') - 1 + offset)).toISOString().slice(0, 7);
}

function firstFree(taken: number[], perMonth: number): number | undefined {
  return Array.from({ length: perMonth }, (_, index) => index + 1).find(
    (slot) => !taken.includes(slot),
  );
}

export async function freeSlots(
  repository: AuditRepository,
  perMonth: number,
  now: Date,
): Promise<number> {
  const taken = await repository.takenSlots(monthKey(now));
  return Math.max(0, perMonth - taken.length);
}

/** First come, first served: the earliest month with a free slot. */
export async function reserveSlot(
  repository: AuditRepository,
  details: AuditDetails,
  { perMonth, queueMonths }: AuditLimits,
  now: Date,
): Promise<Reservation> {
  const current = monthKey(now);
  const refusal = async (): Promise<Reservation | null> => {
    if (await repository.hasHost(details.host)) return { status: 'duplicate' };
    if (await repository.hasPending(details.email, current)) return { status: 'pending' };
    return null;
  };
  const refused = await refusal();
  if (refused) return refused;

  for (let offset = 0; offset < queueMonths; offset += 1) {
    const month = monthKey(now, offset);
    // A failed insert means someone else took that slot first, so look again.
    for (let attempt = 0; attempt <= perMonth; attempt += 1) {
      const slot = firstFree(await repository.takenSlots(month), perMonth);
      if (slot === undefined) break;
      if (await repository.insert({ ...details, month, slot, createdAt: now }, current)) {
        return { status: 'reserved', month };
      }
      const lost = await refusal();
      if (lost) return lost;
    }
  }
  return { status: 'full' };
}
