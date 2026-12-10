/**
 * Country Hijri calendars.
 *
 * Islamic months begin on local moon-sighting announcements, so the same
 * Gregorian day can fall in different Hijri months in different countries.
 *
 * Each announced calendar stores anchors: verified Gregorian dates for the
 * first day of specific Hijri months. The resolver in
 * `src/utils/calendar-system.ts` fills the months between anchors and labels
 * every month with its provenance (`announced`, `derived` or `estimated`).
 *
 * Adding a country or a new Hijri year is a data-only change: append anchors
 * here, cite the sources, and refresh `last_verified`.
 */
import type { CalendarAnchor, CalendarDefinition } from "../types.js";

export const UMM_AL_QURA_CALENDAR_ID = "umm-al-qura";

const ALGERIA_ANCHORS: CalendarAnchor[] = [
  { hijri_year: 1446, hijri_month: 9, gregorian: "2025-03-01" },
  { hijri_year: 1446, hijri_month: 10, gregorian: "2025-03-31" },
  { hijri_year: 1446, hijri_month: 12, gregorian: "2025-05-28" },
  { hijri_year: 1447, hijri_month: 1, gregorian: "2025-06-27" },
  { hijri_year: 1447, hijri_month: 3, gregorian: "2025-08-25" },
  { hijri_year: 1447, hijri_month: 9, gregorian: "2026-02-19" },
  { hijri_year: 1447, hijri_month: 10, gregorian: "2026-03-20" },
  { hijri_year: 1447, hijri_month: 12, gregorian: "2026-05-18" },
  { hijri_year: 1448, hijri_month: 1, gregorian: "2026-06-16" },
  { hijri_year: 1448, hijri_month: 3, gregorian: "2026-08-14" },
];

const EGYPT_ANCHORS: CalendarAnchor[] = [
  { hijri_year: 1446, hijri_month: 9, gregorian: "2025-03-01" },
  { hijri_year: 1446, hijri_month: 10, gregorian: "2025-03-31" },
  { hijri_year: 1446, hijri_month: 12, gregorian: "2025-05-28" },
  { hijri_year: 1447, hijri_month: 1, gregorian: "2025-06-26" },
  { hijri_year: 1447, hijri_month: 3, gregorian: "2025-08-24" },
  { hijri_year: 1447, hijri_month: 9, gregorian: "2026-02-19" },
  { hijri_year: 1447, hijri_month: 10, gregorian: "2026-03-20" },
  { hijri_year: 1447, hijri_month: 12, gregorian: "2026-05-18" },
  { hijri_year: 1448, hijri_month: 1, gregorian: "2026-06-16" },
  { hijri_year: 1448, hijri_month: 3, gregorian: "2026-08-14" },
];

const MOROCCO_ANCHORS: CalendarAnchor[] = [
  { hijri_year: 1446, hijri_month: 9, gregorian: "2025-03-02" },
  { hijri_year: 1446, hijri_month: 10, gregorian: "2025-03-31" },
  { hijri_year: 1446, hijri_month: 12, gregorian: "2025-05-29" },
  { hijri_year: 1447, hijri_month: 3, gregorian: "2025-08-25" },
  { hijri_year: 1447, hijri_month: 9, gregorian: "2026-02-19" },
  { hijri_year: 1447, hijri_month: 10, gregorian: "2026-03-20" },
  { hijri_year: 1447, hijri_month: 12, gregorian: "2026-05-18" },
  { hijri_year: 1448, hijri_month: 3, gregorian: "2026-08-14" },
];

const TUNISIA_ANCHORS: CalendarAnchor[] = [
  { hijri_year: 1446, hijri_month: 9, gregorian: "2025-03-01" },
  { hijri_year: 1446, hijri_month: 10, gregorian: "2025-03-31" },
  { hijri_year: 1446, hijri_month: 12, gregorian: "2025-05-28" },
  { hijri_year: 1447, hijri_month: 1, gregorian: "2025-06-26" },
  { hijri_year: 1447, hijri_month: 3, gregorian: "2025-08-24" },
  { hijri_year: 1447, hijri_month: 9, gregorian: "2026-02-19" },
  { hijri_year: 1447, hijri_month: 10, gregorian: "2026-03-20" },
  { hijri_year: 1447, hijri_month: 12, gregorian: "2026-05-18" },
  { hijri_year: 1448, hijri_month: 1, gregorian: "2026-06-16" },
  { hijri_year: 1448, hijri_month: 3, gregorian: "2026-08-14" },
];

export const CALENDARS: CalendarDefinition[] = [
  {
    id: UMM_AL_QURA_CALENDAR_ID,
    name_en: "Saudi Arabia — Umm al-Qura",
    name_ar: "السعودية — أم القرى",
    country_code: "SA",
    authority: "Umm al-Qura Calendar (KACST)",
    authority_url: "https://www.ummulqura.org.sa/",
    method: "umm-al-qura",
    last_verified: "2026-12-10",
    sources: ["https://www.ummulqura.org.sa/"],
    anchors: [],
  },
  {
    id: "algeria",
    name_en: "Algeria — Ministry of Religious Affairs",
    name_ar: "الجزائر — وزارة الشؤون الدينية والأوقاف",
    country_code: "DZ",
    authority: "Ministry of Religious Affairs and Endowments",
    authority_url: "https://www.marw.dz/",
    method: "announced",
    last_verified: "2026-12-10",
    sources: [
      "https://www.timeanddate.com/holidays/algeria/2025",
      "https://www.timeanddate.com/holidays/algeria/2026",
      "https://www.officeholidays.com/countries/algeria/2026",
    ],
    anchors: ALGERIA_ANCHORS,
  },
  {
    id: "egypt",
    name_en: "Egypt — Dar al-Ifta",
    name_ar: "مصر — دار الإفتاء المصرية",
    country_code: "EG",
    authority: "Dar al-Ifta al-Misriyyah",
    authority_url: "https://www.dar-alifta.org/",
    method: "announced",
    last_verified: "2026-12-10",
    sources: [
      "https://www.timeanddate.com/holidays/egypt/2025",
      "https://www.timeanddate.com/holidays/egypt/2026",
      "https://www.officeholidays.com/countries/egypt/2026",
    ],
    anchors: EGYPT_ANCHORS,
  },
  {
    id: "morocco",
    name_en: "Morocco — Ministry of Habous and Islamic Affairs",
    name_ar: "المغرب — وزارة الأوقاف والشؤون الإسلامية",
    country_code: "MA",
    authority: "Ministry of Habous and Islamic Affairs",
    authority_url: "https://www.habous.gov.ma/",
    method: "announced",
    last_verified: "2026-12-10",
    sources: [
      "https://www.timeanddate.com/holidays/morocco/2025",
      "https://www.timeanddate.com/holidays/morocco/2026",
    ],
    anchors: MOROCCO_ANCHORS,
  },
  {
    id: "tunisia",
    name_en: "Tunisia — Ministry of Religious Affairs",
    name_ar: "تونس — وزارة الشؤون الدينية",
    country_code: "TN",
    authority: "Ministry of Religious Affairs",
    authority_url: "https://www.affaires-religieuses.tn/",
    method: "announced",
    last_verified: "2026-12-10",
    sources: [
      "https://www.timeanddate.com/holidays/tunisia/2025",
      "https://www.timeanddate.com/holidays/tunisia/2026",
    ],
    anchors: TUNISIA_ANCHORS,
  },
];

export function findCalendar(id: string): CalendarDefinition | undefined {
  const normalized = id.trim().toLowerCase();
  return CALENDARS.find((calendar) => calendar.id === normalized);
}

export function findCalendarByCountry(
  countryCode: string,
): CalendarDefinition | undefined {
  const normalized = countryCode.trim().toUpperCase();
  return CALENDARS.find((calendar) => calendar.country_code === normalized);
}

export function calendarIds(): string[] {
  return CALENDARS.map((calendar) => calendar.id);
}

export function countryCodes(): string[] {
  return CALENDARS.flatMap((calendar) =>
    calendar.country_code ? [calendar.country_code] : [],
  );
}
