import tzLookup from "tz-lookup";
import type {
  CompassDirection,
  GregorianDateInfo,
  HighLatitudeRuleName,
  TimeValue,
} from "../types.js";

const TIME_FORMATTERS = new Map<string, Intl.DateTimeFormat>();
const DATE_PARTS_FORMATTERS = new Map<string, Intl.DateTimeFormat>();
const WEEKDAY_FORMATTERS = new Map<string, Intl.DateTimeFormat>();

const GREGORIAN_MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

function getTimeFormatter(timezone: string): Intl.DateTimeFormat {
  let formatter = TIME_FORMATTERS.get(timezone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    TIME_FORMATTERS.set(timezone, formatter);
  }
  return formatter;
}

function getDatePartsFormatter(timezone: string): Intl.DateTimeFormat {
  let formatter = DATE_PARTS_FORMATTERS.get(timezone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });
    DATE_PARTS_FORMATTERS.set(timezone, formatter);
  }
  return formatter;
}

function getWeekdayFormatter(timezone: string): Intl.DateTimeFormat {
  let formatter = WEEKDAY_FORMATTERS.get(timezone);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: timezone,
      weekday: "long",
    });
    WEEKDAY_FORMATTERS.set(timezone, formatter);
  }
  return formatter;
}

export function isValidTimeZone(timezone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

export function resolveTimezone(
  latitude: number,
  longitude: number,
  requestedTimezone: string | undefined,
): { timezone: string; source: "query" | "coordinates" } {
  if (requestedTimezone && requestedTimezone.trim().length > 0) {
    const timezone = requestedTimezone.trim();
    if (!isValidTimeZone(timezone)) {
      throw new RangeError(
        "Invalid timezone. Use a valid IANA timezone such as Europe/London.",
      );
    }
    return { timezone, source: "query" };
  }

  return { timezone: tzLookup(latitude, longitude), source: "coordinates" };
}

export function toTimeValue(date: Date, timezone: string): TimeValue {
  return {
    formatted: getTimeFormatter(timezone).format(date),
    iso: date.toISOString(),
    unix: Math.floor(date.getTime() / 1000),
  };
}

export function toDateIsoInTimezone(date: Date, timezone: string): string {
  const parts = getDatePartsFormatter(timezone).formatToParts(date);
  const year = parts.find((part) => part.type === "year")?.value;
  const month = parts.find((part) => part.type === "month")?.value;
  const day = parts.find((part) => part.type === "day")?.value;

  if (!year || !month || !day) {
    throw new Error("Unable to format date in requested timezone.");
  }

  return `${year}-${month}-${day}`;
}

export function weekdayName(date: Date, timezone: string): string {
  return getWeekdayFormatter(timezone).format(date);
}

export function buildGregorianDateInfo(
  year: number,
  month: number,
  day: number,
  timezone = "UTC",
): GregorianDateInfo {
  const date = new Date(Date.UTC(year, month - 1, day));

  return {
    year,
    month,
    day,
    iso: `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
    month_name_en: GREGORIAN_MONTHS[month - 1] ?? "Unknown",
    weekday_en: weekdayName(date, timezone),
  };
}

export function toCompassDirection(direction: number): CompassDirection {
  const normalized = ((direction % 360) + 360) % 360;

  if (normalized >= 337.5 || normalized < 22.5) return "N";
  if (normalized < 67.5) return "NE";
  if (normalized < 112.5) return "E";
  if (normalized < 157.5) return "SE";
  if (normalized < 202.5) return "S";
  if (normalized < 247.5) return "SW";
  if (normalized < 292.5) return "W";
  return "NW";
}

export function normalizeDirection(direction: number): number {
  return Number((((direction % 360) + 360) % 360).toFixed(2));
}

export function titleCasePrayer(prayer: string): string {
  if (prayer.length === 0 || prayer === "none") return "None";
  return prayer.charAt(0).toUpperCase() + prayer.slice(1);
}

export function titleCaseHighLatitudeRule(rule: string): HighLatitudeRuleName {
  switch (rule) {
    case "middleofthenight":
      return "MiddleOfTheNight";
    case "seventhofthenight":
      return "SeventhOfTheNight";
    case "twilightangle":
      return "TwilightAngle";
    default:
      return "Recommended";
  }
}
