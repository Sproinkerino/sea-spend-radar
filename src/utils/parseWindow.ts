// Lenient parser for free-text event window strings from the JSON.
// Strategy: check patterns from most-specific to least-specific.
export function parseWindowDates(windowStr: string): { start: Date; end: Date } | null {
  const s = windowStr.toLowerCase();

  // "ongoing" — spans the full chart range
  if (s.includes('ongoing')) {
    return { start: new Date('2026-06-01'), end: new Date('2026-07-31') };
  }

  // "YYYY-MM-DD to end of [month]"  e.g. "2026-06-13 to end of July"
  const toEndMatch = windowStr.match(/(\d{4}-\d{2}-\d{2})\s+to\s+end\s+of\s+(\w+)/i);
  if (toEndMatch) {
    const start = new Date(toEndMatch[1]);
    const endMonthName = toEndMatch[2].toLowerCase();
    const monthIndex: Record<string, number> = {
      january: 0, february: 1, march: 2, april: 3, may: 4, june: 5,
      july: 6, august: 7, september: 8, october: 9, november: 10, december: 11,
    };
    const mi = monthIndex[endMonthName];
    const year = mi !== undefined && mi < (start.getMonth()) ? start.getFullYear() + 1 : start.getFullYear();
    const end = mi !== undefined
      ? new Date(year, mi + 1, 0) // last day of the month
      : new Date('2026-07-31');
    return { start, end };
  }

  // "YYYY-MM-DD to YYYY-MM-DD" full date range (ignore trailing junk like "(expected)")
  const dayRangeMatch = windowStr.match(/(\d{4}-\d{2}-\d{2})\s+to\s+(\d{4}-\d{2}-\d{2})/);
  if (dayRangeMatch) {
    return { start: new Date(dayRangeMatch[1]), end: new Date(dayRangeMatch[2]) };
  }

  // "YYYY-MM to YYYY-MM" month range  e.g. "2026-07 to 2026-08 (possible)"
  const monthRangeMatch = windowStr.match(/(\d{4}-\d{2})\s+to\s+(\d{4}-\d{2})/);
  if (monthRangeMatch) {
    const start = new Date(monthRangeMatch[1] + '-01');
    const endMonthStart = new Date(monthRangeMatch[2] + '-01');
    const end = new Date(endMonthStart.getFullYear(), endMonthStart.getMonth() + 1, 0);
    return { start, end };
  }

  // "YYYY-MM-DD onward"  e.g. "2026-06-17 onward"
  const onwardDayMatch = windowStr.match(/(\d{4}-\d{2}-\d{2})\s+onward/i);
  if (onwardDayMatch) {
    return { start: new Date(onwardDayMatch[1]), end: new Date('2026-07-31') };
  }

  // "YYYY-MM onward"
  const onwardMonthMatch = windowStr.match(/(\d{4}-\d{2})\s+onward/i);
  if (onwardMonthMatch) {
    return { start: new Date(onwardMonthMatch[1] + '-01'), end: new Date('2026-07-31') };
  }

  // Single full date "YYYY-MM-DD" (trailing junk like "(expected)" is ignored)
  const singleDayMatch = windowStr.match(/(\d{4}-\d{2}-\d{2})/);
  if (singleDayMatch) {
    const d = new Date(singleDayMatch[1]);
    return { start: d, end: d };
  }

  // Month only "YYYY-MM"  e.g. "2026-06"
  // Use a negative lookahead in spirit: after the match, make sure there's no "-\d{2}" following
  const singleMonthMatch = windowStr.match(/(\d{4}-\d{2})(?![-\d])/);
  if (singleMonthMatch) {
    const start = new Date(singleMonthMatch[1] + '-01');
    const end = new Date(start.getFullYear(), start.getMonth() + 1, 0);
    return { start, end };
  }

  // No parseable date (e.g. "OB54 cycle") — event still renders in card but skipped in chart
  return null;
}

// Extract the primary confidence status from compound strings like
// "confirmed (Spider-Man, June 6 announcement); leaked (Naruto, Ferrari)"
export function parsePrimaryStatus(status: string): 'confirmed' | 'leaked' | 'projected' {
  const lower = status.toLowerCase().trimStart();
  if (lower.startsWith('confirmed')) return 'confirmed';
  if (lower.startsWith('leaked')) return 'leaked';
  return 'projected';
}

// Channels considered "standard" (app-store rails)
const STANDARD_CHANNELS = new Set(['google play', 'app store']);

export function isLocalRail(channel: string): boolean {
  return !STANDARD_CHANNELS.has(channel.toLowerCase().trim());
}
