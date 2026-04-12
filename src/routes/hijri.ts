import { Hono } from "hono";
import type {
  Env,
  GregorianDateInfo,
  HijriConversionResponse,
  HijriDateInfo,
} from "../types.js";
import {
  buildHijriDateInfo,
  gregorianToHijriInfo,
  hijriToGregorianInfo,
} from "../utils/calendar.js";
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

  let input: GregorianDateInfo | HijriDateInfo;
  let output: GregorianDateInfo | HijriDateInfo;

  if (directionResult.value === "toHijri") {
    const dateResult = parseIsoDate(c.req.query("date"));
    if (!dateResult.ok) {
      return c.json({ error: "Bad Request", message: dateResult.message }, 400);
    }

    input = {
      year: dateResult.value.year,
      month: dateResult.value.month,
      day: dateResult.value.day,
      iso: dateResult.value.iso,
      month_name_en: new Intl.DateTimeFormat("en-US", {
        month: "long",
        timeZone: "UTC",
      }).format(
        new Date(
          Date.UTC(
            dateResult.value.year,
            dateResult.value.month - 1,
            dateResult.value.day,
          ),
        ),
      ),
      weekday_en: new Intl.DateTimeFormat("en-US", {
        weekday: "long",
        timeZone: "UTC",
      }).format(
        new Date(
          Date.UTC(
            dateResult.value.year,
            dateResult.value.month - 1,
            dateResult.value.day,
          ),
        ),
      ),
    };
    output = gregorianToHijriInfo(
      dateResult.value.year,
      dateResult.value.month,
      dateResult.value.day,
    );
  } else {
    const hijriInput = parseHijriInput(c.req.query("date"));
    if (!hijriInput.ok) {
      return c.json({ error: "Bad Request", message: hijriInput.message }, 400);
    }

    input = hijriInput.value;
    output = hijriToGregorianInfo(input.year, input.month, input.day, "UTC");
  }

  const body: HijriConversionResponse = {
    direction: directionResult.value,
    input,
    output,
  };

  return c.json(body);
});

export default hijriRoute;
