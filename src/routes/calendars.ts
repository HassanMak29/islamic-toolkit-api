import { Hono } from "hono";
import type { CalendarsResponse, Env } from "../types.js";
import { defaultCalendarId, listCalendars } from "../utils/calendar-system.js";

const calendarsRoute = new Hono<{ Bindings: Env }>();

calendarsRoute.get("/calendars", (c) =>
  c.json({
    default: defaultCalendarId(),
    calendars: listCalendars(),
  } satisfies CalendarsResponse),
);

export default calendarsRoute;
