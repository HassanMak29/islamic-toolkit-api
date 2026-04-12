import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /holidays", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when year is missing", async () => {
    const { res } = await GET(appFetch, "/holidays", makeEnv());
    expect(res.status).toBe(400);
  });

  it("returns a sorted Gregorian holiday list for 2025", async () => {
    const { res } = await GET(
      appFetch,
      "/holidays?year=2025&calendar=gregorian",
      makeEnv(),
    );
    const body = (await res.json()) as {
      year: number;
      holidays: Array<{
        slug: string;
        gregorian: { iso: string; year: number };
      }>;
    };
    expect(res.status).toBe(200);
    expect(body.year).toBe(2025);
    expect(body.holidays.length).toBeGreaterThan(0);
    expect(
      body.holidays.some((holiday) => holiday.slug === "eid-al-fitr"),
    ).toBe(true);
    expect(
      body.holidays.some((holiday) => holiday.slug === "eid-al-adha"),
    ).toBe(true);
    expect(
      body.holidays.every((holiday) => holiday.gregorian.year === 2025),
    ).toBe(true);

    const sorted = [...body.holidays].sort((left, right) =>
      left.gregorian.iso.localeCompare(right.gregorian.iso),
    );
    expect(body.holidays.map((holiday) => holiday.gregorian.iso)).toEqual(
      sorted.map((holiday) => holiday.gregorian.iso),
    );
  });

  it("returns holidays in a requested Hijri year", async () => {
    const { res } = await GET(
      appFetch,
      "/holidays?year=1446&calendar=hijri",
      makeEnv(),
    );
    const body = (await res.json()) as {
      holidays: Array<{ hijri: { year: number } }>;
    };
    expect(res.status).toBe(200);
    expect(body.holidays.every((holiday) => holiday.hijri.year === 1446)).toBe(
      true,
    );
  });
});
