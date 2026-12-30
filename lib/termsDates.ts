/**
 * The two dates of the new terms. Fill them here once ('2027-01-31'): the terms,
 * the privacy policy and the home page FAQ all take them from this file.
 *
 * release: the day 1.0.16 goes live.
 * hosts:   the later date (strikes, host split, promo with wallet): 16 days after
 *          the day the terms email goes out. Publish this page the same day, before
 *          the send: the server reads the page and refuses to send with another
 *          date. If the send ends on a later day, the admin page shows the new date
 *          and it must change here too.
 */
export const TERMS_DATES: { release: string | null; hosts: string | null } = {
  release: '2026-12-31',
  hosts: '2027-01-16',
};

function format(iso: string | null, locale: 'el-GR' | 'en-GB', missing: string): string {
  if (!iso) return missing;
  return new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}

/** Puts the dates in every text of `value`. A date that is not set yet stays visible as a placeholder. */
export function fillTermsDates<T>(value: T, dates = TERMS_DATES): T {
  if (typeof value === 'string') {
    return value
      .replaceAll('[ΗΜΕΡΟΜΗΝΙΑ GO-LIVE]', format(dates.release, 'el-GR', '[ΗΜΕΡΟΜΗΝΙΑ GO-LIVE]'))
      .replaceAll('[GO-LIVE DATE]', format(dates.release, 'en-GB', '[GO-LIVE DATE]'))
      .replaceAll('[ΗΜΕΡΟΜΗΝΙΑ HOSTS]', format(dates.hosts, 'el-GR', '[ΗΜΕΡΟΜΗΝΙΑ HOSTS]'))
      .replaceAll('[HOST DATE]', format(dates.hosts, 'en-GB', '[HOST DATE]')) as T;
  }
  if (Array.isArray(value)) return value.map((item) => fillTermsDates(item, dates)) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, fillTermsDates(item, dates)])) as T;
  }
  return value;
}

/** Stops a production build while a date is missing or wrong. */
export function assertTermsDatesReady(dates = TERMS_DATES): void {
  for (const [name, iso] of Object.entries(dates)) {
    if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso) || Number.isNaN(Date.parse(iso))) {
      throw new Error(`lib/termsDates.ts: the "${name}" date is missing or not like 2027-01-31`);
    }
  }
  if (dates.hosts! <= dates.release!) throw new Error('lib/termsDates.ts: "hosts" must be later than "release"');
}
