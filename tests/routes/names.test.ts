import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /names", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns all 99 names by default", async () => {
    const { res } = await GET(appFetch, "/names", makeEnv());
    const body = (await res.json()) as { count: number; items: unknown[] };
    expect(res.status).toBe(200);
    expect(body.count).toBe(99);
    expect(body.items).toHaveLength(99);
  });

  it("returns Ar-Rahman for number=1", async () => {
    const { res } = await GET(appFetch, "/names?number=1", makeEnv());
    const body = (await res.json()) as {
      items: Array<{ transliteration: string }>;
    };
    expect(res.status).toBe(200);
    expect(body.items[0].transliteration).toBe("Ar-Rahman");
  });

  it("returns As-Sabur for number=99", async () => {
    const { res } = await GET(appFetch, "/names?number=99", makeEnv());
    const body = (await res.json()) as {
      items: Array<{ transliteration: string }>;
    };
    expect(res.status).toBe(200);
    expect(body.items[0].transliteration).toBe("As-Sabur");
  });

  it("returns 400 for out-of-range values", async () => {
    const { res } = await GET(appFetch, "/names?number=100", makeEnv());
    expect(res.status).toBe(400);
  });
});
