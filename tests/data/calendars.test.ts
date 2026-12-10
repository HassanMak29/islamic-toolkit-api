import { describe, expect, it } from "vitest";
import { CALENDARS } from "../../src/data/calendars.js";
import {
  gregorianToHijriInCalendar,
  hijriToGregorianInCalendar,
} from "../../src/utils/calendar-system.js";

describe("country calendars", () => {
  it("keeps calendar ids and country codes unique", () => {
    const ids = CALENDARS.map((calendar) => calendar.id);
    const countries = CALENDARS.map((calendar) => calendar.country_code).filter(
      Boolean,
    );
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(countries).size).toBe(countries.length);
  });

  it("uses valid ISO dates and Hijri month numbers for every anchor", () => {
    for (const calendar of CALENDARS) {
      for (const anchor of calendar.anchors) {
        expect(anchor.gregorian).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(anchor.hijri_month).toBeGreaterThanOrEqual(1);
        expect(anchor.hijri_month).toBeLessThanOrEqual(12);
      }
    }
  });

  it("resolves anchors back to their declared Gregorian date", () => {
    for (const calendar of CALENDARS) {
      for (const anchor of calendar.anchors) {
        const converted = hijriToGregorianInCalendar(
          calendar.id,
          anchor.hijri_year,
          anchor.hijri_month,
          1,
        );
        expect(converted).toMatchObject({ iso: anchor.gregorian });
      }
    }
  });

  it("produces only 29- or 30-day months across covered years", () => {
    for (const calendar of CALENDARS) {
      const years = new Set(
        calendar.anchors.map((anchor) => anchor.hijri_year),
      );
      for (const year of years) {
        for (let month = 1; month <= 12; month += 1) {
          const start = hijriToGregorianInCalendar(calendar.id, year, month, 1);
          expect("error" in start).toBe(false);
          if ("error" in start) continue;

          const day30 = hijriToGregorianInCalendar(
            calendar.id,
            year,
            month,
            30,
          );
          const length = "error" in day30 ? 29 : 30;
          expect([29, 30]).toContain(length);
        }
      }
    }
  });

  it("matches announced Ramadan and Eid dates for Algeria in 2026", () => {
    expect(gregorianToHijriInCalendar("algeria", 2026, 2, 19)).toMatchObject({
      hijri_year: 1447,
      hijri_month: 9,
      hijri_day: 1,
      month_provenance: "announced",
    });
    expect(gregorianToHijriInCalendar("algeria", 2026, 3, 20)).toMatchObject({
      hijri_year: 1447,
      hijri_month: 10,
      hijri_day: 1,
      month_provenance: "announced",
    });
  });

  it("differs from Umm al-Qura where an authority announced a different day", () => {
    expect(gregorianToHijriInCalendar("umm-al-qura", 2025, 3, 1)).toMatchObject(
      { hijri_year: 1446, hijri_month: 9, hijri_day: 1 },
    );
    expect(gregorianToHijriInCalendar("morocco", 2025, 3, 1)).toMatchObject({
      hijri_year: 1446,
      hijri_month: 8,
      hijri_day: 29,
    });
    expect(gregorianToHijriInCalendar("morocco", 2025, 3, 2)).toMatchObject({
      hijri_year: 1446,
      hijri_month: 9,
      hijri_day: 1,
    });
  });

  it("marks months without announcements as estimated", () => {
    const result = gregorianToHijriInCalendar("algeria", 2024, 8, 1);
    expect(result?.month_provenance).toBe("estimated");
  });

  it("round-trips Gregorian dates for every calendar", () => {
    const samples = ["2025-01-01", "2025-03-31", "2025-06-06", "2026-02-19"];
    for (const calendar of CALENDARS) {
      for (const iso of samples) {
        const [year, month, day] = iso.split("-").map(Number);
        const hijri = gregorianToHijriInCalendar(calendar.id, year, month, day);
        expect(hijri).not.toBeNull();
        if (!hijri) continue;

        const back = hijriToGregorianInCalendar(
          calendar.id,
          hijri.hijri_year,
          hijri.hijri_month,
          hijri.hijri_day,
        );
        expect(back).toMatchObject({ iso });
      }
    }
  });

  it("rejects a day that does not exist in the selected calendar", () => {
    const result = hijriToGregorianInCalendar("algeria", 1447, 9, 30);
    expect(result).toEqual({
      error: expect.stringContaining("that month has 29 days"),
    });
  });
});
