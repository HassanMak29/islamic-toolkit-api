import { Hono } from "hono";
import { calendarIds, findCalendar } from "../data/calendars.js";
import type {
  CalendarReference,
  Env,
  GregorianDateInfo,
  HijriConversionResponse,
  HijriDateInfo,
} from "../types.js";
import { buildHijriDateInfo } from "../utils/calendar.js";
import {
  defaultCalendarId,
  gregorianToHijriInCalendar,
  hijriToGregorianInCalendar,
  toCalendarInfo,
} from "../utils/calendar-system.js";
import { buildGregorianDateInfo } from "../utils/time.js";
import { parseEnum, parseInteger, parseIsoDate } from "../utils/validation.js";

const hijriRoute = new Hono<{ Bindings: Env }>();

function parseHijriInput(
  raw: string | undefined,
): { ok: true; value: HijriDateInfo } | { ok: false; message: string } {
  if (!raw || raw.trim().length === 0) {
    return { ok: false, message: "The `date` query parameter is required." };
  }

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(raw.trim());
  if (!match) {
    return {
      ok: false,
      message: "The `date` query parameter must use YYYY-MM-DD format.",
    };
  }

  const yearResult = parseInteger(match[1], "date.year", 1, 3000);
  if (!yearResult.ok) return yearResult;
  const monthResult = parseInteger(match[2], "date.month", 1, 12);
  if (!monthResult.ok) return monthResult;
  const dayResult = parseInteger(match[3], "date.day", 1, 30);
  if (!dayResult.ok) return dayResult;

  return {
    ok: true,
    value: buildHijriDateInfo(
      yearResult.value,
      monthResult.value,
      dayResult.value,
    ),
  };
}

hijriRoute.get("/hijri", (c) => {
  const directionResult = parseEnum(
    c.req.query("direction"),
    "direction",
    ["toHijri", "toGregorian"],
    "toHijri",
  );
  if (!directionResult.ok) {
    return c.json(
      { error: "Bad Request", message: directionResult.message },
      400,
    );
  }

  const calendarId = (c.req.query("calendar") ?? defaultCalendarId())
    .trim()
    .toLowerCase();
  const calendar = findCalendar(calendarId);
  if (!calendar) {
    return c.json(
      {
        error: "Bad Request",
        message: `The \`calendar\` query parameter must be one of: ${calendarIds().join(", ")}.`,
      },
      400,
    );
  }

  let input: GregorianDateInfo | HijriDateInfo;
  let output: GregorianDateInfo | HijriDateInfo;
  let calendarReference: CalendarReference;

  if (directionResult.value === "toHijri") {
    const dateResult = parseIsoDate(c.req.query("date"));
    if (!dateResult.ok) {
      return c.json({ error: "Bad Request", message: dateResult.message }, 400);
    }

    const converted = gregorianToHijriInCalendar(
      calendar.id,
      dateResult.value.year,
      dateResult.value.month,
      dateResult.value.day,
    );
    if (!converted) {
      return c.json(
        {
          error: "Bad Request",
          message:
            "The date could not be converted with the requested Hijri calendar.",
        },
        400,
      );
    }

    input = buildGregorianDateInfo(
      dateResult.value.year,
      dateResult.value.month,
      dateResult.value.day,
      "UTC",
    );
    output = buildHijriDateInfo(
      converted.hijri_year,
      converted.hijri_month,
      converted.hijri_day,
    );
    calendarReference = {
      ...toCalendarInfo(calendar),
      month_provenance: converted.month_provenance,
      month_length: converted.month_length,
    };
  } else {
    const hijriInput = parseHijriInput(c.req.query("date"));
    if (!hijriInput.ok) {
      return c.json({ error: "Bad Request", message: hijriInput.message }, 400);
    }

    const converted = hijriToGregorianInCalendar(
      calendar.id,
      hijriInput.value.year,
      hijriInput.value.month,
      hijriInput.value.day,
    );
    if ("error" in converted) {
      return c.json({ error: "Bad Request", message: converted.error }, 400);
    }

    input = hijriInput.value;
    output = buildGregorianDateInfo(
      converted.year,
      converted.month,
      converted.day,
      "UTC",
    );
    calendarReference = {
      ...toCalendarInfo(calendar),
      month_provenance: converted.month_provenance,
      month_length: converted.month_length,
    };
  }

  const body: HijriConversionResponse = {
    direction: directionResult.value,
    calendar: calendarReference,
    input,
    output,
  };

  return c.json(body);
});

export default hijriRoute;
