import { PrayerTimes, Coordinates, SunnahTimes } from "adhan";
import { Hono } from "hono";
import type { Env, PrayerTimesResponse } from "../types.js";
import { gregorianToHijriInfo } from "../utils/calendar.js";
import {
  buildCalculationParameters,
  HIGH_LATITUDE_RULE_NAMES,
  MADHAB_NAMES,
  PRAYER_METHOD_NAMES,
} from "../utils/prayer.js";
import {
  buildGregorianDateInfo,
  resolveTimezone,
  titleCasePrayer,
  toDateIsoInTimezone,
  toTimeValue,
} from "../utils/time.js";
import {
  parseBoundedNumber,
  parseEnum,
  parseIsoDate,
} from "../utils/validation.js";

const prayerTimesRoute = new Hono<{ Bindings: Env }>();

prayerTimesRoute.get("/prayer-times", async (c) => {
  const latitudeResult = parseBoundedNumber(
    c.req.query("latitude"),
    "latitude",
    -90,
    90,
  );
  if (!latitudeResult.ok) {
    return c.json(
      { error: "Bad Request", message: latitudeResult.message },
      400,
    );
  }

  const longitudeResult = parseBoundedNumber(
    c.req.query("longitude"),
    "longitude",
    -180,
    180,
  );
  if (!longitudeResult.ok) {
    return c.json(
      { error: "Bad Request", message: longitudeResult.message },
      400,
    );
  }

  const methodResult = parseEnum(
    c.req.query("method"),
    "method",
    PRAYER_METHOD_NAMES,
    "MuslimWorldLeague",
  );
  if (!methodResult.ok) {
    return c.json({ error: "Bad Request", message: methodResult.message }, 400);
  }

  const madhabResult = parseEnum(
    c.req.query("madhab"),
    "madhab",
    MADHAB_NAMES,
    "Shafi",
  );
  if (!madhabResult.ok) {
    return c.json({ error: "Bad Request", message: madhabResult.message }, 400);
  }

  const highLatitudeRuleResult = parseEnum(
    c.req.query("highLatitudeRule"),
    "highLatitudeRule",
    HIGH_LATITUDE_RULE_NAMES,
    "Recommended",
  );
  if (!highLatitudeRuleResult.ok) {
    return c.json(
      { error: "Bad Request", message: highLatitudeRuleResult.message },
      400,
    );
  }

  let timezoneData: { timezone: string; source: "query" | "coordinates" };
  try {
    timezoneData = resolveTimezone(
      latitudeResult.value,
      longitudeResult.value,
      c.req.query("timezone"),
    );
  } catch (error) {
    return c.json(
      {
        error: "Bad Request",
        message:
          error instanceof Error
            ? error.message
            : "Unable to resolve timezone.",
      },
      400,
    );
  }

  const requestedDate =
    c.req.query("date") ??
    toDateIsoInTimezone(new Date(), timezoneData.timezone);
  const dateResult = parseIsoDate(requestedDate);
  if (!dateResult.ok) {
    return c.json({ error: "Bad Request", message: dateResult.message }, 400);
  }

  const noCache = c.req.query("nocache") === "1";
  const coordinates = new Coordinates(
    latitudeResult.value,
    longitudeResult.value,
  );
  const calculation = buildCalculationParameters(
    methodResult.value,
    madhabResult.value,
    highLatitudeRuleResult.value,
    coordinates,
  );

  const cacheKey = [
    "prayer",
    latitudeResult.value.toFixed(4),
    longitudeResult.value.toFixed(4),
    dateResult.value.iso,
    methodResult.value,
    madhabResult.value,
    calculation.resolvedRule,
    timezoneData.timezone,
  ].join(":");

  if (!noCache) {
    const cached = await c.env.ISLAMIC_CACHE.get(cacheKey, "json");
    if (cached) {
      const body = cached as PrayerTimesResponse;
      body.cached = true;
      return c.json(body, 200, { "X-Cache": "HIT" });
    }
  }

  const prayerDate = new Date(
    dateResult.value.year,
    dateResult.value.month - 1,
    dateResult.value.day,
  );
  const schedule = new PrayerTimes(coordinates, prayerDate, calculation.params);
  const sunnah = new SunnahTimes(schedule);
  const gregorian = buildGregorianDateInfo(
    dateResult.value.year,
    dateResult.value.month,
    dateResult.value.day,
    timezoneData.timezone,
  );
  const hijri = gregorianToHijriInfo(
    dateResult.value.year,
    dateResult.value.month,
    dateResult.value.day,
  );

  let currentPrayer: string | null = null;
  let nextPrayer: PrayerTimesResponse["next_prayer"] = null;

  if (
    toDateIsoInTimezone(new Date(), timezoneData.timezone) ===
    dateResult.value.iso
  ) {
    const current = schedule.currentPrayer(new Date());
    if (current !== "none") {
      currentPrayer = titleCasePrayer(current);
    }

    const next = schedule.nextPrayer(new Date());
    if (next !== "none") {
      const time = schedule.timeForPrayer(next);
      if (time) {
        nextPrayer = {
          name: titleCasePrayer(next),
          time: toTimeValue(time, timezoneData.timezone),
        };
      }
    }
  }

  const body: PrayerTimesResponse = {
    cached: false,
    coordinates: {
      latitude: latitudeResult.value,
      longitude: longitudeResult.value,
      timezone: timezoneData.timezone,
      timezone_source: timezoneData.source,
    },
    date: {
      gregorian,
      hijri,
    },
    settings: {
      method: methodResult.value,
      madhab: madhabResult.value,
      high_latitude_rule: calculation.resolvedRule,
    },
    timings: {
      fajr: toTimeValue(schedule.fajr, timezoneData.timezone),
      sunrise: toTimeValue(schedule.sunrise, timezoneData.timezone),
      dhuhr: toTimeValue(schedule.dhuhr, timezoneData.timezone),
      asr: toTimeValue(schedule.asr, timezoneData.timezone),
      sunset: toTimeValue(schedule.sunset, timezoneData.timezone),
      maghrib: toTimeValue(schedule.maghrib, timezoneData.timezone),
      isha: toTimeValue(schedule.isha, timezoneData.timezone),
    },
    sunnah: {
      middle_of_the_night: toTimeValue(
        sunnah.middleOfTheNight,
        timezoneData.timezone,
      ),
      last_third_of_the_night: toTimeValue(
        sunnah.lastThirdOfTheNight,
        timezoneData.timezone,
      ),
    },
    current_prayer: currentPrayer,
    next_prayer: nextPrayer,
  };

  c.executionCtx.waitUntil(
    c.env.ISLAMIC_CACHE.put(cacheKey, JSON.stringify(body), {
      expirationTtl: 3600,
    }),
  );

  return c.json(body, 200, { "X-Cache": "MISS" });
});

export default prayerTimesRoute;
