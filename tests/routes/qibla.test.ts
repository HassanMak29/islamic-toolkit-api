import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /qibla", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when longitude is missing", async () => {
    const { res } = await GET(appFetch, "/qibla?latitude=40.7128", makeEnv());
    expect(res.status).toBe(400);
  });

  it("returns the expected bearing for New York City", async () => {
    const { res } = await GET(
      appFetch,
      "/qibla?latitude=40.7128&longitude=-74.0060",
      makeEnv(),
    );
    const body = (await res.json()) as { direction: number; compass: string };
    expect(res.status).toBe(200);
    expect(body.direction).toBeCloseTo(58.48, 2);
    expect(body.compass).toBe("NE");
  });

  it("returns the expected bearing for Sydney", async () => {
    const { res } = await GET(
      appFetch,
      "/qibla?latitude=-33.8688&longitude=151.2093",
      makeEnv(),
    );
    const body = (await res.json()) as { direction: number; compass: string };
    expect(res.status).toBe(200);
    expect(body.direction).toBeCloseTo(277.5, 1);
    expect(body.compass).toBe("W");
  });
});
