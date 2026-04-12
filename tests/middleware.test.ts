import { Hono } from "hono";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { rapidApiAuth } from "../src/middleware.js";
import type { Env } from "../src/types.js";
import { makeEnv } from "./helpers/mockKv.js";

function buildApp() {
  const app = new Hono<{ Bindings: Env }>();
  app.use("*", rapidApiAuth);
  app.get("/protected", (c) => c.text("ok"));
  return app;
}

describe("rapidApiAuth", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("bypasses auth when the secret is empty", async () => {
    const app = buildApp();
    const res = await app.fetch(
      new Request("http://localhost/protected"),
      makeEnv(undefined, ""),
    );
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("ok");
  });

  it("rejects missing proxy secret when configured", async () => {
    const app = buildApp();
    const res = await app.fetch(
      new Request("http://localhost/protected"),
      makeEnv(undefined, "secret"),
    );
    expect(res.status).toBe(401);
  });

  it("rejects a wrong proxy secret", async () => {
    const app = buildApp();
    const res = await app.fetch(
      new Request("http://localhost/protected", {
        headers: { "X-RapidAPI-Proxy-Secret": "wrong" },
      }),
      makeEnv(undefined, "secret"),
    );
    expect(res.status).toBe(401);
  });

  it("allows a correct proxy secret", async () => {
    const app = buildApp();
    const res = await app.fetch(
      new Request("http://localhost/protected", {
        headers: { "X-RapidAPI-Proxy-Secret": "secret" },
      }),
      makeEnv(undefined, "secret"),
    );
    expect(res.status).toBe(200);
  });
});
