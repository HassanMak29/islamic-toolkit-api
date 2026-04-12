import type { HijriMonthInfo } from "../types.js";

export const HIJRI_MONTHS: HijriMonthInfo[] = [
  { number: 1, english: "Muharram", arabic: "محرم" },
  { number: 2, english: "Safar", arabic: "صفر" },
  { number: 3, english: "Rabi al-Awwal", arabic: "ربيع الأول" },
  { number: 4, english: "Rabi al-Thani", arabic: "ربيع الآخر" },
  { number: 5, english: "Jumada al-Ula", arabic: "جمادى الأولى" },
  { number: 6, english: "Jumada al-Akhirah", arabic: "جمادى الآخرة" },
  { number: 7, english: "Rajab", arabic: "رجب" },
  { number: 8, english: "Sha'ban", arabic: "شعبان" },
  { number: 9, english: "Ramadan", arabic: "رمضان" },
  { number: 10, english: "Shawwal", arabic: "شوال" },
  { number: 11, english: "Dhu al-Qadah", arabic: "ذو القعدة" },
  { number: 12, english: "Dhu al-Hijjah", arabic: "ذو الحجة" },
];

export function getHijriMonth(month: number): HijriMonthInfo {
  return (
    HIJRI_MONTHS.find((item) => item.number === month) ?? {
      number: month,
      english: "Unknown",
      arabic: "غير معروف",
    }
  );
}
