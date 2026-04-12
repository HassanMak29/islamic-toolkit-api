import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv, MockKV } from "../helpers/mockKv.js";

describe("GET /prayer-times", () => {
  let appFetch: AppFetch;
  let kv: MockKV;

  beforeEach(async () => {
    vi.resetModules();
    kv = new MockKV();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when latitude is missing", async () => {
    const { res } = await GET(
      appFetch,
      "/prayer-times?longitude=-0.1278",
      makeEnv(kv),
    );
    expect(res.status).toBe(400);
  });

  it("returns 400 for an invalid method", async () => {
    const { res } = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&method=Unknown",
      makeEnv(kv),
    );
    expect(res.status).toBe(400);
  });

  it("returns 400 for an invalid timezone override", async () => {
    const { res } = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&timezone=Nowhere/Invalid",
      makeEnv(kv),
    );
    expect(res.status).toBe(400);
  });

  it("returns the expected prayer schedule for London on 2025-01-01", async () => {
    const { res } = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&date=2025-01-01&timezone=Europe/London&method=MuslimWorldLeague&madhab=Shafi",
      makeEnv(kv),
    );

    const body = (await res.json()) as {
      cached: boolean;
      coordinates: { timezone: string };
      date: { gregorian: { iso: string }; hijri: { iso: string } };
      settings: { high_latitude_rule: string };
      timings: {
        fajr: { formatted: string };
        dhuhr: { formatted: string };
        isha: { formatted: string };
      };
      next_prayer: unknown;
    };

    expect(res.status).toBe(200);
    expect(res.headers.get("X-Cache")).toBe("MISS");
    expect(body.cached).toBe(false);
    expect(body.coordinates.timezone).toBe("Europe/London");
    expect(body.date.gregorian.iso).toBe("2025-01-01");
    expect(body.date.hijri.iso).toBe("1446-07-01");
    expect(body.timings.fajr.formatted).toBe("06:03");
    expect(body.timings.dhuhr.formatted).toBe("12:05");
    expect(body.timings.isha.formatted).toBe("17:59");
    expect(body.settings.high_latitude_rule).toBe("SeventhOfTheNight");
    expect(body.next_prayer).toBeNull();
  });

  it("stores and serves cached prayer schedules", async () => {
    const env = makeEnv(kv);
    const first = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&date=2025-01-01&timezone=Europe/London",
      env,
    );
    await first.ctx.drain();

    const second = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&date=2025-01-01&timezone=Europe/London",
      env,
    );
    const body = (await second.res.json()) as { cached: boolean };

    expect(first.res.headers.get("X-Cache")).toBe("MISS");
    expect(second.res.headers.get("X-Cache")).toBe("HIT");
    expect(body.cached).toBe(true);
  });

  it("bypasses the cache when nocache=1 is set", async () => {
    const env = makeEnv(kv);
    const first = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&date=2025-01-01&timezone=Europe/London",
      env,
    );
    await first.ctx.drain();

    const second = await GET(
      appFetch,
      "/prayer-times?latitude=51.5074&longitude=-0.1278&date=2025-01-01&timezone=Europe/London&nocache=1",
      env,
    );

    expect(second.res.headers.get("X-Cache")).toBe("MISS");
  });
});
