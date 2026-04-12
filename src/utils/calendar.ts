import { toGregorian, toHijri } from "hijri-converter";
import { getHijriMonth } from "../data/hijri-months.js";
import type { GregorianDateInfo, HijriDateInfo } from "../types.js";
import { buildGregorianDateInfo } from "./time.js";

function pad(value: number): string {
  return String(value).padStart(2, "0");
}

export function buildHijriDateInfo(
  year: number,
  month: number,
  day: number,
): HijriDateInfo {
  const monthInfo = getHijriMonth(month);

  return {
    year,
    month,
    day,
    iso: `${String(year).padStart(4, "0")}-${pad(month)}-${pad(day)}`,
    month_name_en: monthInfo.english,
    month_name_ar: monthInfo.arabic,
  };
}

export function gregorianToHijriInfo(
  year: number,
  month: number,
  day: number,
): HijriDateInfo {
  const hijri = toHijri(year, month, day);
  return buildHijriDateInfo(hijri.hy, hijri.hm, hijri.hd);
}

export function hijriToGregorianInfo(
  year: number,
  month: number,
  day: number,
  timezone = "UTC",
): GregorianDateInfo {
  const gregorian = toGregorian(year, month, day);
  return buildGregorianDateInfo(
    gregorian.gy,
    gregorian.gm,
    gregorian.gd,
    timezone,
  );
}
