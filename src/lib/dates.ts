export function dateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseDateKey(key: string): Date {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1, 12, 0, 0, 0);
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  next.setHours(12, 0, 0, 0);
  return next;
}

export function jalaliParts(date: Date): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat("en-u-ca-persian", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
  }).formatToParts(date);
  const pick = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? "0");
  return { year: pick("year"), month: pick("month"), day: pick("day") };
}

export function formatJalali(date: Date): { day: string; monthYear: string; weekday: string } {
  const day = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric" }).format(date);
  const month = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long" }).format(date);
  const year = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(date);
  const weekday = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long" }).format(date);
  return { day, monthYear: `${month} ${year}`, weekday };
}

export function formatHijri(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-islamic-umalqura", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export function formatLong(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

/** ذکر ایام هفته (مفاتیح‌الجنان)، ایندکس برابر Date#getDay */
const WEEKDAY_DHIKR = [
  "یا ذا الجلالِ و الإکرام",
  "یا قاضیَ الحاجات",
  "یا ارحمَ الراحمین",
  "یا حیُّ یا قیّوم",
  "لا إله إلّا الله الملکُ الحقّ المبین",
  "اللهم صلّ علی محمد و آل محمد",
  "یا ربَّ العالمین",
];

export function weekdayDhikr(date = new Date()): string {
  return WEEKDAY_DHIKR[date.getDay()] ?? WEEKDAY_DHIKR[0];
}

export function startOfJalaliMonth(date: Date): Date {
  const cursor = new Date(date);
  cursor.setHours(12, 0, 0, 0);
  while (jalaliParts(cursor).day !== 1) cursor.setDate(cursor.getDate() - 1);
  return cursor;
}

export function jalaliMonthDays(date: Date): Date[] {
  const start = startOfJalaliMonth(date);
  const month = jalaliParts(start).month;
  const days: Date[] = [];
  const cursor = new Date(start);
  while (jalaliParts(cursor).month === month) {
    days.push(new Date(cursor));
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

export function jalaliMonthLabel(date: Date): string {
  const month = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { month: "long" }).format(date);
  const year = new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric" }).format(date);
  return `${month} ${year}`;
}

export function weekIndex(date: Date): number {
  return (date.getDay() + 1) % 7;
}
