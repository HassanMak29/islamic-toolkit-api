import type { MiddlewareHandler } from "hono";
import type { Env } from "./types.js";

export const rapidApiAuth: MiddlewareHandler<{ Bindings: Env }> = async (
  c,
  next,
) => {
  const secret = c.env.RAPIDAPI_PROXY_SECRET;

  if (secret) {
    const provided = c.req.header("X-RapidAPI-Proxy-Secret");
    if (!provided || provided !== secret) {
      return c.json(
        {
          error: "Unauthorized",
          message: "Invalid or missing RapidAPI proxy secret.",
        },
        401,
      );
    }
  }

  await next();
};
