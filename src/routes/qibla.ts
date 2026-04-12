import { Coordinates, Qibla } from "adhan";
import { Hono } from "hono";
import type { Env, QiblaResponse } from "../types.js";
import { normalizeDirection, toCompassDirection } from "../utils/time.js";
import { parseBoundedNumber } from "../utils/validation.js";

const qiblaRoute = new Hono<{ Bindings: Env }>();

qiblaRoute.get("/qibla", (c) => {
  const latitudeResult = parseBoundedNumber(
    c.req.query("latitude"),
    "latitude",
    -90,
    90,
  );
  if (!latitudeResult.ok) {
    return c.json(
      { error: "Bad Request", message: latitudeResult.message },
      400,
    );
  }

  const longitudeResult = parseBoundedNumber(
    c.req.query("longitude"),
    "longitude",
    -180,
    180,
  );
  if (!longitudeResult.ok) {
    return c.json(
      { error: "Bad Request", message: longitudeResult.message },
      400,
    );
  }

  const direction = normalizeDirection(
    Qibla(new Coordinates(latitudeResult.value, longitudeResult.value)),
  );

  const body: QiblaResponse = {
    coordinates: {
      latitude: latitudeResult.value,
      longitude: longitudeResult.value,
    },
    direction,
    compass: toCompassDirection(direction),
  };

  return c.json(body);
});

export default qiblaRoute;
