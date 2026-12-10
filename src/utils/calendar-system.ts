import { toGregorian, toHijri } from "hijri-converter";
import {
  CALENDARS,
  UMM_AL_QURA_CALENDAR_ID,
  findCalendar,
} from "../data/calendars.js";
import type {
  CalendarDefinition,
  CalendarInfo,
  CalendarSummary,
  MonthProvenance,
} from "../types.js";

const DAY_MS = 86_400_000;

interface ResolvedYear {
  /**
   * Index 1..12 are the first day of each Hijri month in UTC ms.
   * Index 13 is the first day of the next Hijri year and bounds month 12.
   */
  starts: number[];
  provenance: MonthProvenance[];
}

const yearCache = new Map<string, ResolvedYear>();

function isoToUtcMs(iso: string): number {
  const ms = Date.parse(`${iso}T00:00:00Z`);
  if (!Number.isFinite(ms)) {
    throw new Error(`Invalid Hijri calendar anchor date: ${iso}`);
  }
  return ms;
}

function msToIso(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function ummAlQuraStartMs(hijriYear: number, hijriMonth: number): number {
  const gregorian = toGregorian(hijriYear, hijriMonth, 1);
  return Date.UTC(gregorian.gy, gregorian.gm - 1, gregorian.gd);
}

function ummAlQuraLength(hijriYear: number, hijriMonth: number): number {
  const start = ummAlQuraStartMs(hijriYear, hijriMonth);
  const end =
    hijriMonth === 12
      ? ummAlQuraStartMs(hijriYear + 1, 1)
      : ummAlQuraStartMs(hijriYear, hijriMonth + 1);
  return Math.round((end - start) / DAY_MS);
}

function resolveYear(
  calendar: CalendarDefinition,
  hijriYear: number,
): ResolvedYear {
  const cacheKey = `${calendar.id}:${hijriYear}`;
  const cached = yearCache.get(cacheKey);
  if (cached) return cached;

  const starts = new Array<number>(14).fill(0);
  const provenance = new Array<MonthProvenance>(14).fill(
    calendar.method === "umm-al-qura" ? "calculated" : "estimated",
  );

  for (let month = 1; month <= 13; month += 1) {
    starts[month] =
      month === 13
        ? ummAlQuraStartMs(hijriYear + 1, 1)
        : ummAlQuraStartMs(hijriYear, month);
  }

  if (calendar.method !== "umm-al-qura") {
    const known = new Map<number, number>();
    for (const anchor of calendar.anchors) {
      if (anchor.hijri_year === hijriYear) {
        known.set(anchor.hijri_month, isoToUtcMs(anchor.gregorian));
      }
      if (anchor.hijri_year === hijriYear + 1 && anchor.hijri_month === 1) {
        known.set(13, isoToUtcMs(anchor.gregorian));
      }
    }

    const knownMonths = [...known.keys()].sort((left, right) => left - right);
    for (const [month, start] of known) {
      starts[month] = start;
      provenance[month] = "announced";
    }

    if (knownMonths.length === 0) {
      for (let month = 1; month <= 13; month += 1) {
        provenance[month] = "estimated";
      }
    }

    for (let index = 0; index < knownMonths.length - 1; index += 1) {
      const from = knownMonths[index];
      const to = knownMonths[index + 1];
      if (to - from <= 1) continue;

      const totalDays = Math.round(
        (known.get(to)! - known.get(from)!) / DAY_MS,
      );
      const monthCount = to - from;
      const extraThirtyDayMonths = totalDays - 29 * monthCount;
      if (extraThirtyDayMonths < 0 || extraThirtyDayMonths > monthCount) {
        throw new Error(
          `Calendar "${calendar.id}" has inconsistent anchors between ${hijriYear}-${from} and ${hijriYear}-${to}`,
        );
      }

      const middleMonths: number[] = [];
      for (let month = from + 1; month < to; month += 1) {
        middleMonths.push(month);
      }

      const thirtyDayMonths = new Set(
        [...middleMonths]
          .sort(
            (left, right) =>
              ummAlQuraLength(hijriYear, right) -
                ummAlQuraLength(hijriYear, left) || left - right,
          )
          .slice(0, extraThirtyDayMonths),
      );

      let cursor = known.get(from)!;
      for (const month of middleMonths) {
        cursor += (thirtyDayMonths.has(month) ? 30 : 29) * DAY_MS;
        starts[month] = cursor;
        provenance[month] = "derived";
      }
    }

    if (knownMonths.length > 0) {
      const firstKnown = knownMonths[0];
      if (firstKnown > 1) {
        let cursor = starts[firstKnown];
        for (let month = firstKnown - 1; month >= 1; month -= 1) {
          cursor -= ummAlQuraLength(hijriYear, month) * DAY_MS;
          starts[month] = cursor;
          provenance[month] = "estimated";
        }
      }

      const lastKnown = knownMonths.at(-1)!;
      if (lastKnown < 13) {
        let cursor = starts[lastKnown];
        for (let month = lastKnown + 1; month <= 13; month += 1) {
          cursor += ummAlQuraLength(hijriYear, month - 1) * DAY_MS;
          starts[month] = cursor;
          provenance[month] = "estimated";
        }
      }
    }
  }

  for (let month = 1; month <= 12; month += 1) {
    const length = Math.round((starts[month + 1] - starts[month]) / DAY_MS);
    if (length !== 29 && length !== 30) {
      throw new Error(
        `Calendar "${calendar.id}" produced a ${length}-day month for ${hijriYear}-${month}`,
      );
    }
  }

  const resolved: ResolvedYear = { starts, provenance };
  yearCache.set(cacheKey, resolved);
  return resolved;
}

function requireCalendar(calendarId: string): CalendarDefinition {
  const calendar = findCalendar(calendarId);
  if (!calendar) {
    throw new Error(`Unknown Hijri calendar: ${calendarId}`);
  }
  return calendar;
}

export function toCalendarInfo(calendar: CalendarDefinition): CalendarInfo {
  return {
    id: calendar.id,
    name_en: calendar.name_en,
    name_ar: calendar.name_ar,
    country_code: calendar.country_code,
    authority: calendar.authority,
    authority_url: calendar.authority_url,
    method: calendar.method,
    last_verified: calendar.last_verified,
    sources: calendar.sources,
  };
}

export function toCalendarSummary(
  calendar: CalendarDefinition,
): CalendarSummary {
  const years = [
    ...new Set(calendar.anchors.map((anchor) => anchor.hijri_year)),
  ].sort((left, right) => left - right);
  const months = calendar.anchors
    .map(
      (anchor) =>
        `${anchor.hijri_year}-${String(anchor.hijri_month).padStart(2, "0")}`,
    )
    .sort();

  return {
    ...toCalendarInfo(calendar),
    coverage: {
      hijri_years: years,
      announced_months: [...new Set(months)],
    },
  };
}

export function listCalendars(): CalendarSummary[] {
  return CALENDARS.map(toCalendarSummary);
}

export function defaultCalendarId(): string {
  return UMM_AL_QURA_CALENDAR_ID;
}

interface CalendarMonth {
  start_ms: number;
  length: number;
  provenance: MonthProvenance;
}

function monthState(resolved: ResolvedYear, hijriMonth: number): CalendarMonth {
  return {
    start_ms: resolved.starts[hijriMonth],
    length: Math.round(
      (resolved.starts[hijriMonth + 1] - resolved.starts[hijriMonth]) / DAY_MS,
    ),
    provenance: resolved.provenance[hijriMonth],
  };
}

export interface GregorianToHijriResult {
  hijri_year: number;
  hijri_month: number;
  hijri_day: number;
  month_provenance: MonthProvenance;
  month_length: number;
}

export function gregorianToHijriInCalendar(
  calendarId: string,
  year: number,
  month: number,
  day: number,
): GregorianToHijriResult | null {
  const calendar = requireCalendar(calendarId);
  const target = Date.UTC(year, month - 1, day);
  const baseYear = toHijri(year, month, day).hy;

  for (const candidate of [baseYear, baseYear - 1, baseYear + 1]) {
    const resolved = resolveYear(calendar, candidate);
    if (target < resolved.starts[1] || target >= resolved.starts[13]) {
      continue;
    }

    for (let hijriMonth = 12; hijriMonth >= 1; hijriMonth -= 1) {
      if (target >= resolved.starts[hijriMonth]) {
        const state = monthState(resolved, hijriMonth);
        return {
          hijri_year: candidate,
          hijri_month: hijriMonth,
          hijri_day: Math.round((target - state.start_ms) / DAY_MS) + 1,
          month_provenance: state.provenance,
          month_length: state.length,
        };
      }
    }
  }

  return null;
}

export type HijriToGregorianResult =
  | {
      iso: string;
      year: number;
      month: number;
      day: number;
      month_provenance: MonthProvenance;
      month_length: number;
    }
  | { error: string };

export function hijriToGregorianInCalendar(
  calendarId: string,
  hijriYear: number,
  hijriMonth: number,
  hijriDay: number,
): HijriToGregorianResult {
  const calendar = requireCalendar(calendarId);
  const resolved = resolveYear(calendar, hijriYear);
  const state = monthState(resolved, hijriMonth);

  // Month names are resolved by the caller; keep the message generic here.
  if (hijriDay > state.length) {
    return {
      error: `Day ${hijriDay} does not exist in month ${hijriMonth} of ${hijriYear} in the "${calendar.id}" calendar (that month has ${state.length} days).`,
    };
  }

  const ms = state.start_ms + (hijriDay - 1) * DAY_MS;
  const date = new Date(ms);
  return {
    iso: msToIso(ms),
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    month_provenance: state.provenance,
    month_length: state.length,
  };
}

export function calendarMonthMetadata(
  calendarId: string,
  hijriYear: number,
  hijriMonth: number,
): { month_provenance: MonthProvenance; month_length: number } {
  const calendar = requireCalendar(calendarId);
  const state = monthState(resolveYear(calendar, hijriYear), hijriMonth);
  return {
    month_provenance: state.provenance,
    month_length: state.length,
  };
}
