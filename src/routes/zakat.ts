import { Hono } from "hono";
import type { Env, ZakatResponse } from "../types.js";
import { parseNonNegativeNumber, toFixedNumber } from "../utils/validation.js";

const zakatRoute = new Hono<{ Bindings: Env }>();

const GOLD_NISAB_GRAMS = 87.48;
const SILVER_NISAB_GRAMS = 612.36;
const ZAKAT_RATE = 0.025;

zakatRoute.get("/zakat", (c) => {
  const savingsResult = parseNonNegativeNumber(
    c.req.query("savings"),
    "savings",
  );
  if (!savingsResult.ok) {
    return c.json(
      { error: "Bad Request", message: savingsResult.message },
      400,
    );
  }

  const goldGramsResult = parseNonNegativeNumber(
    c.req.query("gold_grams"),
    "gold_grams",
    { required: false },
  );
  if (!goldGramsResult.ok) {
    return c.json(
      { error: "Bad Request", message: goldGramsResult.message },
      400,
    );
  }

  const silverGramsResult = parseNonNegativeNumber(
    c.req.query("silver_grams"),
    "silver_grams",
    { required: false },
  );
  if (!silverGramsResult.ok) {
    return c.json(
      { error: "Bad Request", message: silverGramsResult.message },
      400,
    );
  }

  const goldPriceResult = parseNonNegativeNumber(
    c.req.query("gold_price_per_gram"),
    "gold_price_per_gram",
  );
  if (!goldPriceResult.ok) {
    return c.json(
      { error: "Bad Request", message: goldPriceResult.message },
      400,
    );
  }

  const silverPriceResult = parseNonNegativeNumber(
    c.req.query("silver_price_per_gram"),
    "silver_price_per_gram",
  );
  if (!silverPriceResult.ok) {
    return c.json(
      { error: "Bad Request", message: silverPriceResult.message },
      400,
    );
  }

  const goldValue = goldGramsResult.value * goldPriceResult.value;
  const silverValue = silverGramsResult.value * silverPriceResult.value;
  const totalWealth = savingsResult.value + goldValue + silverValue;
  const goldStandard = GOLD_NISAB_GRAMS * goldPriceResult.value;
  const silverStandard = SILVER_NISAB_GRAMS * silverPriceResult.value;
  const preferredThreshold = Math.min(goldStandard, silverStandard);
  const isObligatory = totalWealth >= preferredThreshold;

  const body: ZakatResponse = {
    assets: {
      savings: toFixedNumber(savingsResult.value),
      gold_grams: toFixedNumber(goldGramsResult.value),
      silver_grams: toFixedNumber(silverGramsResult.value),
      gold_value: toFixedNumber(goldValue),
      silver_value: toFixedNumber(silverValue),
    },
    nisab: {
      gold_standard: toFixedNumber(goldStandard),
      silver_standard: toFixedNumber(silverStandard),
      preferred_threshold: toFixedNumber(preferredThreshold),
    },
    total_wealth: toFixedNumber(totalWealth),
    zakat_rate: ZAKAT_RATE,
    zakat_due: isObligatory ? toFixedNumber(totalWealth * ZAKAT_RATE) : 0,
    is_obligatory: isObligatory,
    standards: {
      gold: totalWealth >= goldStandard,
      silver: totalWealth >= silverStandard,
    },
  };

  return c.json(body);
});

export default zakatRoute;
