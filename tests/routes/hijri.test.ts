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
