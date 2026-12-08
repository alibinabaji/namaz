export const PRAYER_KEYS = ["fajr", "dhuhr", "asr", "maghrib", "isha"] as const;

export type PrayerKey = (typeof PRAYER_KEYS)[number];

export type PrayerStatus = "ontime" | "late" | "qada";

export interface DayPrayer {
  status: PrayerStatus | null;
}

export type DayRecord = Record<PrayerKey, DayPrayer>;

export interface QadaLogEntry {
  id: string;
  prayer: PrayerKey;
  delta: number;
  kind: "past" | "makeup" | "day";
  note?: string;
  at: string;
  date?: string;
}

export interface DhikrItem {
  id: string;
  title: string;
  arabic: string;
  category: string;
  target: number;
  custom: boolean;
}

export interface Settings {
  vibration: boolean;
  quranFont: number;
  lastRead: { surah: number; ayah: number } | null;
  tasbihId: string;
  cityId: string;
}

export interface AppState {
  days: Record<string, DayRecord>;
  qada: Record<PrayerKey, number>;
  qadaLog: QadaLogEntry[];
  dhikr: DhikrItem[];
  dhikrToday: { date: string; counts: Record<string, number> };
  dhikrTotal: Record<string, number>;
  settings: Settings;
}

export interface SurahMeta {
  id: number;
  ar: string;
  en: string;
  fa: string;
  ayahs: number;
  place: string;
}

export interface Verse {
  n: number;
  a: string;
  f: string;
}
