import { describe, expect, it } from "vitest";
import { NAMES_OF_ALLAH } from "../../src/data/names.js";

describe("NAMES_OF_ALLAH", () => {
  it("contains exactly 99 names", () => {
    expect(NAMES_OF_ALLAH).toHaveLength(99);
  });

  it("covers numbers 1 through 99 without duplicates", () => {
    const numbers = NAMES_OF_ALLAH.map((item) => item.number);
    expect(new Set(numbers).size).toBe(99);
    expect(numbers[0]).toBe(1);
    expect(numbers[98]).toBe(99);
  });

  it("has unique transliterations", () => {
    const transliterations = NAMES_OF_ALLAH.map((item) => item.transliteration);
    expect(new Set(transliterations).size).toBe(transliterations.length);
  });

  it("has non-empty Arabic and English values for each entry", () => {
    for (const item of NAMES_OF_ALLAH) {
      expect(item.arabic.length).toBeGreaterThan(0);
      expect(item.transliteration.length).toBeGreaterThan(0);
      expect(item.meaning_en.length).toBeGreaterThan(0);
    }
  });
});
