import {
  CalculationMethod,
  Coordinates,
  HighLatitudeRule,
  Madhab,
} from "adhan";
import type { CalculationParameters } from "adhan";
import type {
  HighLatitudeRuleName,
  MadhabName,
  PrayerMethodName,
} from "../types.js";
import { titleCaseHighLatitudeRule } from "./time.js";

export const PRAYER_METHOD_NAMES = [
  "MuslimWorldLeague",
  "Egyptian",
  "Karachi",
  "UmmAlQura",
  "Dubai",
  "Qatar",
  "Kuwait",
  "MoonsightingCommittee",
  "Singapore",
  "Turkey",
  "Tehran",
  "NorthAmerica",
] as const satisfies readonly PrayerMethodName[];

export const MADHAB_NAMES = [
  "Shafi",
  "Hanafi",
] as const satisfies readonly MadhabName[];

export const HIGH_LATITUDE_RULE_NAMES = [
  "Recommended",
  "MiddleOfTheNight",
  "SeventhOfTheNight",
  "TwilightAngle",
] as const satisfies readonly HighLatitudeRuleName[];

type MethodFactory = () => CalculationParameters;

const METHOD_FACTORIES: Record<PrayerMethodName, MethodFactory> = {
  MuslimWorldLeague: CalculationMethod.MuslimWorldLeague,
  Egyptian: CalculationMethod.Egyptian,
  Karachi: CalculationMethod.Karachi,
  UmmAlQura: CalculationMethod.UmmAlQura,
  Dubai: CalculationMethod.Dubai,
  Qatar: CalculationMethod.Qatar,
  Kuwait: CalculationMethod.Kuwait,
  MoonsightingCommittee: CalculationMethod.MoonsightingCommittee,
  Singapore: CalculationMethod.Singapore,
  Turkey: CalculationMethod.Turkey,
  Tehran: CalculationMethod.Tehran,
  NorthAmerica: CalculationMethod.NorthAmerica,
};

const MADHAB_VALUES: Record<MadhabName, (typeof Madhab)[keyof typeof Madhab]> =
  {
    Shafi: Madhab.Shafi,
    Hanafi: Madhab.Hanafi,
  };

export function buildCalculationParameters(
  methodName: PrayerMethodName,
  madhabName: MadhabName,
  highLatitudeRuleName: HighLatitudeRuleName,
  coordinates: Coordinates,
): { params: CalculationParameters; resolvedRule: HighLatitudeRuleName } {
  const params = METHOD_FACTORIES[methodName]();
  params.madhab = MADHAB_VALUES[madhabName];

  if (highLatitudeRuleName === "Recommended") {
    const recommendedRule = HighLatitudeRule.recommended(coordinates);
    params.highLatitudeRule = recommendedRule;
    return {
      params,
      resolvedRule: titleCaseHighLatitudeRule(recommendedRule),
    };
  }

  switch (highLatitudeRuleName) {
    case "MiddleOfTheNight":
      params.highLatitudeRule = HighLatitudeRule.MiddleOfTheNight;
      break;
    case "SeventhOfTheNight":
      params.highLatitudeRule = HighLatitudeRule.SeventhOfTheNight;
      break;
    case "TwilightAngle":
      params.highLatitudeRule = HighLatitudeRule.TwilightAngle;
      break;
  }

  return {
    params,
    resolvedRule: highLatitudeRuleName,
  };
}
