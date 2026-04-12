import type { IslamicHoliday } from "../types.js";

export const ISLAMIC_HOLIDAYS: IslamicHoliday[] = [
  {
    slug: "islamic-new-year",
    name_en: "Islamic New Year",
    name_ar: "رأس السنة الهجرية",
    hijri_month: 1,
    hijri_day: 1,
    category: "holiday",
    description: "The first day of Muharram and the start of a new Hijri year.",
  },
  {
    slug: "ashura",
    name_en: "Ashura",
    name_ar: "عاشوراء",
    hijri_month: 1,
    hijri_day: 10,
    category: "observance",
    description:
      "An important day of fasting and remembrance observed on the tenth of Muharram.",
  },
  {
    slug: "mawlid",
    name_en: "Mawlid al-Nabi",
    name_ar: "المولد النبوي",
    hijri_month: 3,
    hijri_day: 12,
    category: "observance",
    description:
      "A widely observed commemoration of the birth of the Prophet Muhammad.",
  },
  {
    slug: "isra-miraj",
    name_en: "Isra and Mi'raj",
    name_ar: "الإسراء والمعراج",
    hijri_month: 7,
    hijri_day: 27,
    category: "observance",
    description:
      "A common observance remembering the Night Journey and Ascension.",
  },
  {
    slug: "nisf-shaban",
    name_en: "Mid-Sha'ban",
    name_ar: "ليلة النصف من شعبان",
    hijri_month: 8,
    hijri_day: 15,
    category: "observance",
    description:
      "A commonly observed devotional night in the middle of Sha'ban.",
  },
  {
    slug: "ramadan-begins",
    name_en: "Start of Ramadan",
    name_ar: "بداية رمضان",
    hijri_month: 9,
    hijri_day: 1,
    category: "season",
    description: "The beginning of the month of fasting.",
  },
  {
    slug: "laylat-al-qadr",
    name_en: "Laylat al-Qadr (Common Observance)",
    name_ar: "ليلة القدر",
    hijri_month: 9,
    hijri_day: 27,
    category: "observance",
    description:
      "A commonly observed date for the Night of Decree in the last ten nights of Ramadan.",
  },
  {
    slug: "eid-al-fitr",
    name_en: "Eid al-Fitr",
    name_ar: "عيد الفطر",
    hijri_month: 10,
    hijri_day: 1,
    category: "holiday",
    description: "Festival marking the end of Ramadan.",
  },
  {
    slug: "white-days-shawwal",
    name_en: "Six Days of Shawwal (Start)",
    name_ar: "بداية صيام ستة من شوال",
    hijri_month: 10,
    hijri_day: 2,
    category: "observance",
    description:
      "A common starting point for the recommended six fasts of Shawwal.",
  },
  {
    slug: "day-of-arafah",
    name_en: "Day of Arafah",
    name_ar: "يوم عرفة",
    hijri_month: 12,
    hijri_day: 9,
    category: "observance",
    description:
      "The day before Eid al-Adha and a major day of devotion during Hajj.",
  },
  {
    slug: "eid-al-adha",
    name_en: "Eid al-Adha",
    name_ar: "عيد الأضحى",
    hijri_month: 12,
    hijri_day: 10,
    category: "holiday",
    description:
      "Festival of sacrifice beginning on the tenth of Dhu al-Hijjah.",
  },
  {
    slug: "days-of-tashriq-start",
    name_en: "Days of Tashriq (Start)",
    name_ar: "بداية أيام التشريق",
    hijri_month: 12,
    hijri_day: 11,
    category: "observance",
    description: "The first of the Days of Tashriq following Eid al-Adha.",
  },
];
