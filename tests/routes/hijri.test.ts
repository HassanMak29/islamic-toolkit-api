import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /hijri", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when date is missing", async () => {
    const { res } = await GET(appFetch, "/hijri", makeEnv());
    expect(res.status).toBe(400);
  });

  it("returns 400 for an unsupported direction", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=2025-01-01&direction=sideways",
      makeEnv(),
    );
    expect(res.status).toBe(400);
  });

  it("converts Gregorian to Hijri correctly", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=2025-01-01&direction=toHijri",
      makeEnv(),
    );
    const body = (await res.json()) as {
      output: { iso: string; month_name_en: string };
    };
    expect(res.status).toBe(200);
    expect(body.output.iso).toBe("1446-07-01");
    expect(body.output.month_name_en).toBe("Rajab");
  });

  it("uses Umm al-Qura by default and reports the calendar", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=2025-01-01&direction=toHijri",
      makeEnv(),
    );
    const body = (await res.json()) as {
      calendar: { id: string; method: string; month_provenance: string };
    };
    expect(res.status).toBe(200);
    expect(body.calendar.id).toBe("umm-al-qura");
    expect(body.calendar.method).toBe("umm-al-qura");
  });

  it("converts with an announced country calendar", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=2026-02-19&direction=toHijri&calendar=algeria",
      makeEnv(),
    );
    const body = (await res.json()) as {
      calendar: {
        id: string;
        country_code: string;
        month_provenance: string;
        month_length: number;
      };
      output: { iso: string; month_name_en: string };
    };
    expect(res.status).toBe(200);
    expect(body.output.iso).toBe("1447-09-01");
    expect(body.output.month_name_en).toBe("Ramadan");
    expect(body.calendar).toMatchObject({
      id: "algeria",
      country_code: "DZ",
      month_provenance: "announced",
    });
  });

  it("returns 400 for an unknown calendar", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=2026-02-19&calendar=atlantis",
      makeEnv(),
    );
    expect(res.status).toBe(400);
  });

  it("rejects a Hijri day that the country calendar does not have", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=1447-09-30&direction=toGregorian&calendar=algeria",
      makeEnv(),
    );
    expect(res.status).toBe(400);
  });

  it("converts Hijri to Gregorian correctly", async () => {
    const { res } = await GET(
      appFetch,
      "/hijri?date=1446-07-01&direction=toGregorian",
      makeEnv(),
    );
    const body = (await res.json()) as {
      output: { iso: string; month_name_en: string };
    };
    expect(res.status).toBe(200);
    expect(body.output.iso).toBe("2025-01-01");
    expect(body.output.month_name_en).toBe("January");
  });
});
