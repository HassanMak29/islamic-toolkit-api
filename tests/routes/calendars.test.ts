import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /calendars", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("lists the supported calendars and the default", async () => {
    const { res } = await GET(appFetch, "/calendars", makeEnv());
    const body = (await res.json()) as {
      default: string;
      calendars: Array<{ id: string; coverage: { hijri_years: number[] } }>;
    };
    expect(res.status).toBe(200);
    expect(body.default).toBe("umm-al-qura");
    const ids = body.calendars.map((calendar) => calendar.id);
    expect(ids).toEqual(
      expect.arrayContaining(["umm-al-qura", "algeria", "egypt", "morocco"]),
    );
    const algeria = body.calendars.find(
      (calendar) => calendar.id === "algeria",
    );
    expect(algeria?.coverage.hijri_years).toEqual(
      expect.arrayContaining([1446, 1447]),
    );
  });

  it("requires the proxy secret when one is configured", async () => {
    const { res } = await GET(
      appFetch,
      "/calendars",
      makeEnv(undefined, "secret"),
    );
    expect(res.status).toBe(401);
  });
});
