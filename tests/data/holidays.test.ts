import { describe, expect, it } from "vitest";
import { ISLAMIC_HOLIDAYS } from "../../src/data/holidays.js";

describe("ISLAMIC_HOLIDAYS", () => {
  it("contains the core holiday dataset", () => {
    expect(ISLAMIC_HOLIDAYS.length).toBeGreaterThanOrEqual(10);
  });

  it("contains Eid al-Fitr and Eid al-Adha", () => {
    const slugs = ISLAMIC_HOLIDAYS.map((holiday) => holiday.slug);
    expect(slugs).toContain("eid-al-fitr");
    expect(slugs).toContain("eid-al-adha");
  });

  it("keeps Hijri month and day values inside valid ranges", () => {
    for (const holiday of ISLAMIC_HOLIDAYS) {
      expect(holiday.hijri_month).toBeGreaterThanOrEqual(1);
      expect(holiday.hijri_month).toBeLessThanOrEqual(12);
      expect(holiday.hijri_day).toBeGreaterThanOrEqual(1);
      expect(holiday.hijri_day).toBeLessThanOrEqual(30);
    }
  });

  it("has unique slug values", () => {
    const slugs = ISLAMIC_HOLIDAYS.map((holiday) => holiday.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
