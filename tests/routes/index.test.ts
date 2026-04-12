import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GET, loadApp, type AppFetch } from "../helpers/app.js";
import { makeEnv } from "../helpers/mockKv.js";

describe("main routes", () => {
  let appFetch: AppFetch;

  beforeEach(async () => {
    vi.resetModules();
    appFetch = await loadApp();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("GET / returns the testing UI", async () => {
    const { res } = await GET(appFetch, "/", makeEnv());
    const body = await res.text();
    expect(res.status).toBe(200);
    expect(body).toContain("Islamic Toolkit API");
    expect(body).toContain("Prayer Times");
  });

  it("GET /health returns a healthy JSON payload", async () => {
    const { res } = await GET(appFetch, "/health", makeEnv());
    const body = (await res.json()) as {
      status: string;
      version: string;
      runtime: string;
    };
    expect(res.status).toBe(200);
    expect(body.status).toBe("ok");
    expect(body.version).toBe("1.0.0");
    expect(body.runtime).toContain("Cloudflare");
  });

  it("GET /logo.svg returns the SVG logo with cache headers", async () => {
    const { res } = await GET(appFetch, "/logo.svg", makeEnv());
    const body = await res.text();
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toContain("image/svg+xml");
    expect(res.headers.get("Cache-Control")).toContain("max-age=86400");
    expect(body).toContain("<svg");
  });

  it("returns 404 for unknown routes", async () => {
    const { res } = await GET(appFetch, "/unknown", makeEnv());
    const body = (await res.json()) as { error: string; message: string };
    expect(res.status).toBe(404);
    expect(body.error).toBe("Not Found");
  });

  it("enforces auth on protected routes when a secret is configured", async () => {
    const { res } = await GET(appFetch, "/names", makeEnv(undefined, "secret"));
    expect(res.status).toBe(401);
  });

  it("allows protected routes when the correct header is supplied", async () => {
    const { res } = await GET(
      appFetch,
      "/names?number=1",
      makeEnv(undefined, "secret"),
      { headers: { "X-RapidAPI-Proxy-Secret": "secret" } },
    );
    expect(res.status).toBe(200);
  });
});
