import { toHijri } from "hijri-converter";
import { Hono } from "hono";
import { ISLAMIC_HOLIDAYS } from "../data/holidays.js";
import type { Env, HolidaysResponse } from "../types.js";
import { buildHijriDateInfo, hijriToGregorianInfo } from "../utils/calendar.js";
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

  const items = new Map<string, HolidaysResponse["holidays"][number]>();

  if (calendarResult.value === "hijri") {
    for (const holiday of ISLAMIC_HOLIDAYS) {
      const hijri = buildHijriDateInfo(
        yearResult.value,
        holiday.hijri_month,
        holiday.hijri_day,
      );
      const gregorian = hijriToGregorianInfo(
        yearResult.value,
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
  } else {
    const startHijriYear = toHijri(yearResult.value, 1, 1).hy;
    const endHijriYear = toHijri(yearResult.value, 12, 31).hy;

    for (
      let hijriYear = startHijriYear - 1;
      hijriYear <= endHijriYear + 1;
      hijriYear += 1
    ) {
      for (const holiday of ISLAMIC_HOLIDAYS) {
        const gregorian = hijriToGregorianInfo(
          hijriYear,
          holiday.hijri_month,
          holiday.hijri_day,
        );
        if (gregorian.year !== yearResult.value) {
          continue;
        }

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
    }
  }

  const holidays = [...items.values()].sort((left, right) =>
    left.gregorian.iso.localeCompare(right.gregorian.iso),
  );

  return c.json({
    calendar: calendarResult.value,
    year: yearResult.value,
    holidays,
  } satisfies HolidaysResponse);
});

export default holidaysRoute;
