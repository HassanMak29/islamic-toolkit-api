import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("GET /zakat", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns 400 when a required field is missing", async () => {
    const { res } = await GET(
      appFetch,
      "/zakat?savings=1000&gold_price_per_gram=70",
      makeEnv(),
    );
    expect(res.status).toBe(400);
  });

  it("calculates zakat due for a simple savings-only case", async () => {
    const { res } = await GET(
      appFetch,
      "/zakat?savings=10000&gold_grams=0&silver_grams=0&gold_price_per_gram=70&silver_price_per_gram=0.9",
      makeEnv(),
    );
    const body = (await res.json()) as {
      total_wealth: number;
      zakat_due: number;
      is_obligatory: boolean;
    };
    expect(res.status).toBe(200);
    expect(body.total_wealth).toBe(10000);
    expect(body.zakat_due).toBe(250);
    expect(body.is_obligatory).toBe(true);
  });

  it("returns zero due when wealth is below Nisab", async () => {
    const { res } = await GET(
      appFetch,
      "/zakat?savings=100&gold_grams=0&silver_grams=0&gold_price_per_gram=70&silver_price_per_gram=0.9",
      makeEnv(),
    );
    const body = (await res.json()) as {
      zakat_due: number;
      is_obligatory: boolean;
    };
    expect(res.status).toBe(200);
    expect(body.zakat_due).toBe(0);
    expect(body.is_obligatory).toBe(false);
  });

  it("includes gold and silver asset values in the total wealth", async () => {
    const { res } = await GET(
      appFetch,
      "/zakat?savings=1000&gold_grams=10&silver_grams=100&gold_price_per_gram=70&silver_price_per_gram=1",
      makeEnv(),
    );
    const body = (await res.json()) as {
      assets: { gold_value: number; silver_value: number };
      total_wealth: number;
    };
    expect(res.status).toBe(200);
    expect(body.assets.gold_value).toBe(700);
    expect(body.assets.silver_value).toBe(100);
    expect(body.total_wealth).toBe(1800);
  });
});
