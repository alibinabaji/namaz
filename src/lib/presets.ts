import type { DhikrItem, PrayerKey } from "./types";

export const PRAYER_META: Record<PrayerKey, { title: string; rakat: string }> = {
  fajr: { title: "صبح", rakat: "۲ رکعت" },
  dhuhr: { title: "ظهر", rakat: "۴ رکعت" },
  asr: { title: "عصر", rakat: "۴ رکعت" },
  maghrib: { title: "مغرب", rakat: "۳ رکعت" },
  isha: { title: "عشا", rakat: "۴ رکعت" },
};

export const STATUS_META = {
  ontime: { title: "در وقت", tone: "ok" as const },
  late: { title: "با تأخیر", tone: "warn" as const },
  qada: { title: "قضا شده", tone: "bad" as const },
};

export const DHIKR_PRESETS: DhikrItem[] = [
  { id: "subhanallah", title: "سبحان‌الله", arabic: "سُبْحَانَ اللَّهِ", category: "تسبیحات", target: 33, custom: false },
  { id: "alhamdulillah", title: "الحمدلله", arabic: "الْحَمْدُ لِلَّهِ", category: "تسبیحات", target: 33, custom: false },
  { id: "allahuakbar", title: "الله‌اکبر", arabic: "اللَّهُ أَكْبَرُ", category: "تسبیحات", target: 34, custom: false },
  { id: "tahlil", title: "لا اله الا الله", arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ", category: "تسبیحات", target: 100, custom: false },
  { id: "istighfar", title: "استغفار", arabic: "أَسْتَغْفِرُ اللَّهَ", category: "استغفار", target: 100, custom: false },
  { id: "istighfar-long", title: "استغفار بلند", arabic: "أَسْتَغْفِرُ اللَّهَ رَبِّي وَأَتُوبُ إِلَيْهِ", category: "استغفار", target: 70, custom: false },
  { id: "salawat", title: "صلوات", arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ", category: "صلوات", target: 100, custom: false },
  { id: "hawqala", title: "حوقله", arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ", category: "اذکار روزانه", target: 100, custom: false },
  { id: "hasbuna", title: "حسبنا الله", arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ", category: "اذکار روزانه", target: 100, custom: false },
  { id: "hayy", title: "یا حی یا قیوم", arabic: "يَا حَيُّ يَا قَيُّومُ", category: "اذکار روزانه", target: 100, custom: false },
  { id: "tasbih-long", title: "تسبیح کبیر", arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ سُبْحَانَ اللَّهِ الْعَظِيمِ", category: "اذکار روزانه", target: 100, custom: false },
];

export const DHIKR_CATEGORIES = ["تسبیحات", "استغفار", "صلوات", "اذکار روزانه", "شخصی"] as const;
