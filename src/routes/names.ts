import { Hono } from "hono";
import { NAMES_OF_ALLAH } from "../data/names.js";
import type { Env, NamesResponse } from "../types.js";
import { parseInteger } from "../utils/validation.js";

const namesRoute = new Hono<{ Bindings: Env }>();

namesRoute.get("/names", (c) => {
  const rawNumber = c.req.query("number");
  if (!rawNumber) {
    return c.json({
      count: NAMES_OF_ALLAH.length,
      items: NAMES_OF_ALLAH,
    } satisfies NamesResponse);
  }

  const numberResult = parseInteger(rawNumber, "number", 1, 99);
  if (!numberResult.ok) {
    return c.json({ error: "Bad Request", message: numberResult.message }, 400);
  }

  const item = NAMES_OF_ALLAH.find(
    (name) => name.number === numberResult.value,
  );
  if (!item) {
    return c.json(
      { error: "Not Found", message: "Requested name was not found." },
      404,
    );
  }

  return c.json({ count: 1, items: [item] } satisfies NamesResponse);
});

export default namesRoute;
