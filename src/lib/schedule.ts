// Reads the published Google Sheet (CSV) at build time and turns it into departures.
// The office keeps editing the sheet as before; a scheduled rebuild picks up changes.
import fallbackCsv from '../data/schedule-fallback.csv?raw';

const SHEET_CSV =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vR4G2rNsiuXvAiiaRH-ye0NsOv6mfqw5y5yrvqSGQcRt9gzqGjw6gEoTvPbJPeHwNbr6fcQG44L8U33/pub?output=csv';

export type Status = 'available' | 'on-hold' | 'booked';
export type Season = 'low' | 'medium' | 'high';

export type Departure = {
  date: Date;
  iso: string;
  status: Status;
  /** Only set when the sheet labels that week (e.g. LOW SEASON). */
  season: Season | null;
};

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

function parseDate(raw: string): Date | null {
  const m = raw.trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (!m) return null;
  const [, d, mo, y] = m.map(Number);
  if (y < 2020 || mo < 1 || mo > 12 || d < 1 || d > 31) return null;
  return new Date(Date.UTC(y, mo - 1, d));
}

export function parseSchedule(csv: string): Departure[] {
  const out: Departure[] = [];
  for (const cells of parseCsv(csv)) {
    const date = parseDate(cells[0] ?? '');
    if (!date) continue;
    const rest = cells.slice(1).map((c) => c.trim());
    const joined = rest.join(' ').toUpperCase();
    const season: Season | null = joined.includes('LOW SEASON')
      ? 'low'
      : joined.includes('MEDIUM SEASON')
        ? 'medium'
        : joined.includes('HIGH SEASON')
          ? 'high'
          : null;
    // Sheet convention: "C" = confirmed charter, 🅾️ = optioned (on hold).
    const status: Status = rest.some((c) => c.toUpperCase() === 'C')
      ? 'booked'
      : rest.some((c) => c.includes('🅾'))
        ? 'on-hold'
        : 'available';
    out.push({ date, iso: date.toISOString().slice(0, 10), status, season });
  }
  return out.sort((a, b) => a.date.getTime() - b.date.getTime());
}

let cache: Departure[] | null = null;

export async function getDepartures(): Promise<Departure[]> {
  if (cache) return cache;
  let csv = fallbackCsv;
  try {
    const res = await fetch(SHEET_CSV, { signal: AbortSignal.timeout(8000) });
    if (res.ok) csv = await res.text();
  } catch {
    console.warn('[schedule] Google Sheet unreachable, using fallback CSV');
  }
  cache = parseSchedule(csv);
  return cache;
}

// SCHEDULE_FROM=2025-01-01 lets you preview the list with past sheet data.
const defaultFrom = () => (import.meta.env.SCHEDULE_FROM ? new Date(import.meta.env.SCHEDULE_FROM) : new Date());

export async function getUpcoming(from = defaultFrom()): Promise<Departure[]> {
  const all = await getDepartures();
  return all.filter((d) => d.date >= from);
}
