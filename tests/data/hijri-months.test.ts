import { describe, expect, it } from "vitest";
import { getHijriMonth, HIJRI_MONTHS } from "../../src/data/hijri-months.js";

describe("HIJRI_MONTHS", () => {
  it("contains exactly 12 months", () => {
    expect(HIJRI_MONTHS).toHaveLength(12);
  });

  it("has contiguous month numbers from 1 to 12", () => {
    expect(HIJRI_MONTHS.map((month) => month.number)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
  });

  it("returns Ramadan for month 9", () => {
    expect(getHijriMonth(9).english).toBe("Ramadan");
    expect(getHijriMonth(9).arabic.length).toBeGreaterThan(0);
  });

  it("falls back to Unknown for an invalid month number", () => {
    expect(getHijriMonth(99).english).toBe("Unknown");
  });
});
