// Date helpers — powers the "next matches first" smart ordering requested by the user.
// Tournament runs 11 Jun – 19 Jul 2026.

const MONTHS: Record<string, number> = {
  Jun: 5, // JS months are 0-indexed
  Jul: 6,
};

const TOURNAMENT_YEAR = 2026;

/**
 * Parse a match date string like "11 Jun" or "19 Jul · MetLife NJ" into a Date.
 * Returns null if it cannot be parsed.
 */
export function parseMatchDate(raw: string): Date | null {
  if (!raw) return null;
  // Take only the first two tokens ("11", "Jun"); ignore the rest after a space/dot.
  const clean = raw.split(/[·.]/)[0].trim();
  const parts = clean.split(/\s+/);
  if (parts.length < 2) return null;
  const day = parseInt(parts[0], 10);
  const mon = MONTHS[parts[1]];
  if (isNaN(day) || mon === undefined) return null;
  return new Date(TOURNAMENT_YEAR, mon, day, 12, 0, 0);
}

/**
 * Sort matches so that the NEXT upcoming matches appear FIRST.
 *
 * Order:
 *   1. Matches whose date is today or in the future (closest first).
 *   2. Matches from the past (most recent first — so you can still review yesterday's games).
 *
 * The user complained about having to scroll to the bottom to find the next matches
 * they need to bet on. This fixes that.
 */
export function smartDateSort<T extends { date: string }>(items: T[]): T[] {
  const now = new Date();
  const nowMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const withDates = items.map((item) => {
    const d = parseMatchDate(item.date);
    return { item, d };
  });

  const upcoming = withDates
    .filter((x) => x.d !== null && x.d >= nowMidnight)
    .sort((a, b) => (a.d!.getTime() - b.d!.getTime()));

  const past = withDates
    .filter((x) => x.d === null || x.d < nowMidnight)
    .sort((a, b) => {
      // No-date items go to the very end of the "past" group.
      if (a.d === null) return 1;
      if (b.d === null) return -1;
      return b.d.getTime() - a.d.getTime();
    });

  return [...upcoming, ...past].map((x) => x.item);
}

/**
 * Group a list of matches by their date string, preserving smart order.
 */
export function groupByDateSmart<T extends { date: string; id: string }>(
  items: T[]
): { date: string; matches: T[] }[] {
  const sorted = smartDateSort(items);
  const groups: { date: string; matches: T[] }[] = [];
  for (const item of sorted) {
    const last = groups[groups.length - 1];
    if (last && last.date === item.date) {
      last.matches.push(item);
    } else {
      groups.push({ date: item.date, matches: [item] });
    }
  }
  return groups;
}

/**
 * Human-friendly relative day label for a match date.
 * Examples: "Hoy", "Mañana", "Ayer", "12 Jun".
 */
export function relativeDayLabel(raw: string): string {
  const d = parseMatchDate(raw);
  if (!d) return raw;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const diffDays = Math.round(
    (target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
  );
  if (diffDays === 0) return 'Hoy';
  if (diffDays === 1) return 'Mañana';
  if (diffDays === -1) return 'Ayer';
  if (diffDays > 1 && diffDays <= 7) return `En ${diffDays} días`;
  if (diffDays < -1 && diffDays >= -7) return `Hace ${Math.abs(diffDays)} días`;
  return raw;
}

/**
 * True if the match date is today or in the future.
 */
export function isUpcoming(raw: string): boolean {
  const d = parseMatchDate(raw);
  if (!d) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return d >= today;
}
