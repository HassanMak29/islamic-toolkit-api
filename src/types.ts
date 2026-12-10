export interface Env {
  ISLAMIC_CACHE: KVNamespace;
  RAPIDAPI_PROXY_SECRET: string;
}

export interface ApiErrorBody {
  error: string;
  message: string;
}

export type PrayerMethodName =
  | "MuslimWorldLeague"
  | "Egyptian"
  | "Karachi"
  | "UmmAlQura"
  | "Dubai"
  | "Qatar"
  | "Kuwait"
  | "MoonsightingCommittee"
  | "Singapore"
  | "Turkey"
  | "Tehran"
  | "NorthAmerica";

export type MadhabName = "Shafi" | "Hanafi";

export type HighLatitudeRuleName =
  "Recommended" | "MiddleOfTheNight" | "SeventhOfTheNight" | "TwilightAngle";

export type CalendarDirection = "toHijri" | "toGregorian";
export type CalendarView = "hijri" | "gregorian";

export type CalendarMethod = "umm-al-qura" | "announced";

export type MonthProvenance =
  "announced" | "derived" | "estimated" | "calculated";

export interface CalendarAnchor {
  hijri_year: number;
  hijri_month: number;
  /** First Gregorian day of the Hijri month, as YYYY-MM-DD. */
  gregorian: string;
}

export interface CalendarDefinition {
  id: string;
  name_en: string;
  name_ar: string;
  country_code: string | null;
  authority: string;
  authority_url: string | null;
  method: CalendarMethod;
  last_verified: string;
  sources: string[];
  anchors: CalendarAnchor[];
}

export interface CalendarInfo {
  id: string;
  name_en: string;
  name_ar: string;
  country_code: string | null;
  authority: string;
  authority_url: string | null;
  method: CalendarMethod;
  last_verified: string;
  sources: string[];
}

export interface CalendarSummary extends CalendarInfo {
  coverage: {
    hijri_years: number[];
    announced_months: string[];
  };
}

export interface CalendarReference extends CalendarInfo {
  month_provenance: MonthProvenance;
  month_length: number;
}

export interface CalendarsResponse {
  default: string;
  calendars: CalendarSummary[];
}

export type CompassDirection =
  "N" | "NE" | "E" | "SE" | "S" | "SW" | "W" | "NW";

export interface TimeValue {
  formatted: string;
  iso: string;
  unix: number;
}

export interface HijriMonthInfo {
  number: number;
  english: string;
  arabic: string;
}

export interface HijriDateInfo {
  year: number;
  month: number;
  day: number;
  iso: string;
  month_name_en: string;
  month_name_ar: string;
}

export interface GregorianDateInfo {
  year: number;
  month: number;
  day: number;
  iso: string;
  month_name_en: string;
  weekday_en: string;
}

export interface IslamicHoliday {
  slug: string;
  name_en: string;
  name_ar: string;
  hijri_month: number;
  hijri_day: number;
  category: "holiday" | "observance" | "season";
  description: string;
}

export interface NameOfAllah {
  number: number;
  arabic: string;
  transliteration: string;
  meaning_en: string;
}

export interface PrayerTimesResponse {
  cached: boolean;
  coordinates: {
    latitude: number;
    longitude: number;
    timezone: string;
    timezone_source: "query" | "coordinates";
  };
  date: {
    gregorian: GregorianDateInfo;
    hijri: HijriDateInfo;
  };
  settings: {
    method: PrayerMethodName;
    madhab: MadhabName;
    high_latitude_rule: HighLatitudeRuleName;
  };
  timings: {
    fajr: TimeValue;
    sunrise: TimeValue;
    dhuhr: TimeValue;
    asr: TimeValue;
    sunset: TimeValue;
    maghrib: TimeValue;
    isha: TimeValue;
  };
  sunnah: {
    middle_of_the_night: TimeValue;
    last_third_of_the_night: TimeValue;
  };
  current_prayer: string | null;
  next_prayer: { name: string; time: TimeValue } | null;
}

export interface QiblaResponse {
  coordinates: { latitude: number; longitude: number };
  direction: number;
  compass: CompassDirection;
}

export interface HijriConversionResponse {
  direction: CalendarDirection;
  calendar: CalendarReference;
  input: HijriDateInfo | GregorianDateInfo;
  output: HijriDateInfo | GregorianDateInfo;
}

export interface HolidaysResponse {
  calendar: CalendarView;
  country: string | null;
  hijri_calendar: CalendarInfo;
  year: number;
  holidays: Array<{
    slug: string;
    name_en: string;
    name_ar: string;
    category: IslamicHoliday["category"];
    description: string;
    hijri: HijriDateInfo;
    gregorian: GregorianDateInfo;
  }>;
}

export interface NamesResponse {
  count: number;
  items: NameOfAllah[];
}

export interface ZakatResponse {
  assets: {
    savings: number;
    gold_grams: number;
    silver_grams: number;
    gold_value: number;
    silver_value: number;
  };
  nisab: {
    gold_standard: number;
    silver_standard: number;
    preferred_threshold: number;
  };
  total_wealth: number;
  zakat_rate: number;
  zakat_due: number;
  is_obligatory: boolean;
  standards: {
    gold: boolean;
    silver: boolean;
  };
}
