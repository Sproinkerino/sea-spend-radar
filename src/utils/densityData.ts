import type { Game } from '../types';
import { parseWindowDates } from './parseWindow';

export interface DensityDay {
  date: string;        // ISO "YYYY-MM-DD"
  label: string;       // human-readable "Jun 1"
  count: number;       // number of live events on this day
  events: string[];    // event labels for tooltip
}

function addDays(d: Date, n: number): Date {
  const r = new Date(d);
  r.setDate(r.getDate() + n);
  return r;
}

function toISO(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function toLabel(d: Date): string {
  // "Jun 1", "Jul 19", etc. — used as Recharts x-axis keys
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

export function buildDensityData(games: Game[]): DensityDay[] {
  const chartStart = new Date('2026-06-01');
  const chartEnd = new Date('2026-07-31');

  // Map ISO date string → list of live event labels
  const dayMap = new Map<string, string[]>();
  let cur = new Date(chartStart);
  while (cur <= chartEnd) {
    dayMap.set(toISO(cur), []);
    cur = addDays(cur, 1);
  }

  for (const game of games) {
    for (const event of game.events) {
      const parsed = parseWindowDates(event.window);
      if (!parsed) continue; // "OB54 cycle" etc. — no date, skip in chart

      const effectiveStart = parsed.start < chartStart ? chartStart : parsed.start;
      const effectiveEnd = parsed.end > chartEnd ? chartEnd : parsed.end;

      if (effectiveStart > chartEnd || effectiveEnd < chartStart) continue;

      let day = new Date(effectiveStart);
      while (day <= effectiveEnd) {
        const key = toISO(day);
        if (dayMap.has(key)) {
          dayMap.get(key)!.push(`${game.name}: ${event.name}`);
        }
        day = addDays(day, 1);
      }
    }
  }

  const result: DensityDay[] = [];
  let d = new Date(chartStart);
  while (d <= chartEnd) {
    const key = toISO(d);
    const events = dayMap.get(key) ?? [];
    result.push({ date: key, label: toLabel(d), count: events.length, events });
    d = addDays(d, 1);
  }
  return result;
}
