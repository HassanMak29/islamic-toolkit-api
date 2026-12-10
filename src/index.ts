import { Hono } from "hono";
import { cors } from "hono/cors";
import { secureHeaders } from "hono/secure-headers";
import { rapidApiAuth } from "./middleware.js";
import { LOGO_SVG } from "./logo.js";
import prayerTimesRoute from "./routes/prayer-times.js";
import qiblaRoute from "./routes/qibla.js";
import hijriRoute from "./routes/hijri.js";
import calendarsRoute from "./routes/calendars.js";
import holidaysRoute from "./routes/holidays.js";
import namesRoute from "./routes/names.js";
import zakatRoute from "./routes/zakat.js";
import type { Env } from "./types.js";
import { buildUI } from "./ui.js";

const app = new Hono<{ Bindings: Env }>();

app.use("*", secureHeaders());
app.use("*", cors({ origin: "*", allowMethods: ["GET", "OPTIONS"] }));

app.get("/", (c) => c.html(buildUI(c.env.RAPIDAPI_PROXY_SECRET ?? "")));

app.get("/logo.svg", (c) =>
  c.body(LOGO_SVG, 200, {
    "Content-Type": "image/svg+xml",
    "Cache-Control": "public, max-age=86400",
  }),
);

app.get("/health", (c) =>
  c.json({
    status: "ok",
    version: "1.1.0",
    runtime: "Cloudflare Workers",
    timestamp: new Date().toISOString(),
  }),
);

app.use("/prayer-times", rapidApiAuth);
app.use("/qibla", rapidApiAuth);
app.use("/hijri", rapidApiAuth);
app.use("/holidays", rapidApiAuth);
app.use("/calendars", rapidApiAuth);
app.use("/names", rapidApiAuth);
app.use("/zakat", rapidApiAuth);

app.route("/", prayerTimesRoute);
app.route("/", qiblaRoute);
app.route("/", hijriRoute);
app.route("/", holidaysRoute);
app.route("/", calendarsRoute);
app.route("/", namesRoute);
app.route("/", zakatRoute);

app.notFound((c) => {
  return c.json(
    {
      error: "Not Found",
      message:
        "Unknown endpoint. Use GET /prayer-times, /qibla, /hijri, /holidays, /calendars, /names, or /zakat.",
    },
    404,
  );
});

app.onError((error, c) => {
  console.error("[islamic-toolkit-api] Unhandled error:", error);
  return c.json(
    {
      error: "Internal Server Error",
      message: "An unexpected error occurred.",
    },
    500,
  );
});

export default {
  fetch: app.fetch,
} satisfies ExportedHandler<Env>;
