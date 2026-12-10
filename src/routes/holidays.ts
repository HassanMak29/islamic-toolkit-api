import { toHijri } from "hijri-converter";
import { Hono } from "hono";
import {
  countryCodes,
  findCalendar,
  findCalendarByCountry,
} from "../data/calendars.js";
import { ISLAMIC_HOLIDAYS } from "../data/holidays.js";
import type { Env, HolidaysResponse } from "../types.js";
import { buildHijriDateInfo } from "../utils/calendar.js";
import {
  defaultCalendarId,
  hijriToGregorianInCalendar,
  toCalendarInfo,
} from "../utils/calendar-system.js";
import { buildGregorianDateInfo } from "../utils/time.js";
import { parseEnum, parseInteger } from "../utils/validation.js";

const holidaysRoute = new Hono<{ Bindings: Env }>();

holidaysRoute.get("/holidays", (c) => {
  const calendarResult = parseEnum(
    c.req.query("calendar"),
    "calendar",
    ["gregorian", "hijri"],
    "gregorian",
  );
  if (!calendarResult.ok) {
    return c.json(
      { error: "Bad Request", message: calendarResult.message },
      400,
    );
  }

  const yearResult = parseInteger(c.req.query("year"), "year", 1, 3000);
  if (!yearResult.ok) {
    return c.json({ error: "Bad Request", message: yearResult.message }, 400);
  }

  const countryCode = c.req.query("country")?.trim().toUpperCase();
  let calendar = findCalendar(defaultCalendarId());
  if (countryCode) {
    calendar = findCalendarByCountry(countryCode);
    if (!calendar) {
      return c.json(
        {
          error: "Bad Request",
          message: `The \`country\` query parameter must be one of: ${countryCodes().join(", ")}.`,
        },
        400,
      );
    }
  }
  if (!calendar) {
    return c.json(
      {
        error: "Internal Server Error",
        message: "Default calendar is missing.",
      },
      500,
    );
  }

  const items = new Map<string, HolidaysResponse["holidays"][number]>();

  const addHoliday = (hijriYear: number, gregorianYear?: number) => {
    for (const holiday of ISLAMIC_HOLIDAYS) {
      const converted = hijriToGregorianInCalendar(
        calendar.id,
        hijriYear,
        holiday.hijri_month,
        holiday.hijri_day,
      );
      if ("error" in converted) {
        continue;
      }
      if (gregorianYear !== undefined && converted.year !== gregorianYear) {
        continue;
      }

      const gregorian = buildGregorianDateInfo(
        converted.year,
        converted.month,
        converted.day,
        "UTC",
      );
      const hijri = buildHijriDateInfo(
        hijriYear,
        holiday.hijri_month,
        holiday.hijri_day,
      );
      items.set(`${holiday.slug}:${gregorian.iso}`, {
        slug: holiday.slug,
        name_en: holiday.name_en,
        name_ar: holiday.name_ar,
        category: holiday.category,
        description: holiday.description,
        hijri,
        gregorian,
      });
    }
  };

  if (calendarResult.value === "hijri") {
    addHoliday(yearResult.value);
  } else {
    const startHijriYear = toHijri(yearResult.value, 1, 1).hy;
    const endHijriYear = toHijri(yearResult.value, 12, 31).hy;

    for (
      let hijriYear = startHijriYear - 2;
      hijriYear <= endHijriYear + 2;
      hijriYear += 1
    ) {
      addHoliday(hijriYear, yearResult.value);
    }
  }

  const holidays = [...items.values()].sort((left, right) =>
    left.gregorian.iso.localeCompare(right.gregorian.iso),
  );

  return c.json({
    calendar: calendarResult.value,
    country: countryCode ?? null,
    hijri_calendar: toCalendarInfo(calendar),
    year: yearResult.value,
    holidays,
  } satisfies HolidaysResponse);
});

export default holidaysRoute;
