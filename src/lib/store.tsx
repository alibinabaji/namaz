"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { dateKey } from "./dates";
import { uid } from "./format";
import { DHIKR_PRESETS } from "./presets";
import type { AppState, DayRecord, DhikrItem, PrayerKey, PrayerStatus, Settings } from "./types";
import { PRAYER_KEYS } from "./types";

const STORAGE_KEY = "namaz-app-v1";

function emptyDay(): DayRecord {
  return {
    fajr: { status: null },
    dhuhr: { status: null },
    asr: { status: null },
    maghrib: { status: null },
    isha: { status: null },
  };
}

function emptyQada(): Record<PrayerKey, number> {
  return { fajr: 0, dhuhr: 0, asr: 0, maghrib: 0, isha: 0 };
}

function defaultState(): AppState {
  return {
    days: {},
    qada: emptyQada(),
    qadaLog: [],
    dhikr: DHIKR_PRESETS,
    dhikrToday: { date: dateKey(), counts: {} },
    dhikrTotal: {},
    settings: {
      vibration: true,
      quranFont: 28,
      lastRead: null,
      tasbihId: "subhanallah",
      cityId: "tehran",
    },
  };
}

function clampQada(n: number) {
  return Math.max(0, Math.round(n));
}

function hydrate(raw: Partial<AppState> | null): AppState {
  const base = defaultState();
  if (!raw) return base;
  return {
    days: raw.days ?? {},
    qada: { ...emptyQada(), ...raw.qada },
    qadaLog: Array.isArray(raw.qadaLog) ? raw.qadaLog : [],
    dhikr: Array.isArray(raw.dhikr) && raw.dhikr.length ? raw.dhikr : DHIKR_PRESETS,
    dhikrToday: raw.dhikrToday ?? base.dhikrToday,
    dhikrTotal: raw.dhikrTotal ?? {},
    settings: { ...base.settings, ...raw.settings },
  };
}

type Store = {
  ready: boolean;
  state: AppState;
  todayKey: string;
  dayOf: (key: string) => DayRecord;
  setPrayer: (key: string, prayer: PrayerKey, status: PrayerStatus | null) => void;
  addPastQada: (prayer: PrayerKey, count: number, note?: string) => void;
  makeupQada: (prayer: PrayerKey, count: number, note?: string) => void;
  addDhikr: (item: Omit<DhikrItem, "id" | "custom">) => void;
  updateDhikr: (id: string, patch: Partial<DhikrItem>) => void;
  removeDhikr: (id: string) => void;
  bumpCount: (id: string, delta?: number) => void;
  resetTodayCount: (id: string) => void;
  patchSettings: (patch: Partial<Settings>) => void;
  resetAll: () => void;
};

const Ctx = createContext<Store | null>(null);

function readState(): AppState {
  if (typeof window === "undefined") return defaultState();
  try {
    const next = hydrate(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null") as Partial<AppState> | null);
    if (next.dhikrToday.date !== dateKey()) {
      next.dhikrToday = { date: dateKey(), counts: {} };
    }
    return next;
  } catch {
    return defaultState();
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<AppState>(defaultState);
  const todayKey = dateKey();

  useEffect(() => {
    setState(readState());
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [ready, state]);

  const dayOf = useCallback(
    (key: string) => state.days[key] ?? emptyDay(),
    [state.days],
  );

  const setPrayer = useCallback((key: string, prayer: PrayerKey, status: PrayerStatus | null) => {
    setState((prev) => {
      const current = prev.days[key] ?? emptyDay();
      const oldStatus = current[prayer].status;
      const qada = { ...prev.qada };
      let log = prev.qadaLog;
      if (oldStatus === "qada" && status !== "qada") {
        qada[prayer] = clampQada(qada[prayer] - 1);
      }
      if (status === "qada" && oldStatus !== "qada") {
        qada[prayer] = clampQada(qada[prayer] + 1);
        log = [
          {
            id: uid(),
            prayer,
            delta: 1,
            kind: "day" as const,
            date: key,
            at: new Date().toISOString(),
          },
          ...log,
        ].slice(0, 200);
      }
      return {
        ...prev,
        qada,
        qadaLog: log,
        days: {
          ...prev.days,
          [key]: { ...current, [prayer]: { status } },
        },
      };
    });
  }, []);

  const addPastQada = useCallback((prayer: PrayerKey, count: number, note?: string) => {
    const n = clampQada(count);
    if (!n) return;
    setState((prev) => ({
      ...prev,
      qada: { ...prev.qada, [prayer]: clampQada(prev.qada[prayer] + n) },
      qadaLog: [
        { id: uid(), prayer, delta: n, kind: "past" as const, note, at: new Date().toISOString() },
        ...prev.qadaLog,
      ].slice(0, 200),
    }));
  }, []);

  const makeupQada = useCallback((prayer: PrayerKey, count: number, note?: string) => {
    const n = clampQada(count);
    if (!n) return;
    setState((prev) => {
      const applied = Math.min(n, prev.qada[prayer]);
      if (!applied) return prev;
      return {
        ...prev,
        qada: { ...prev.qada, [prayer]: clampQada(prev.qada[prayer] - applied) },
        qadaLog: [
          { id: uid(), prayer, delta: -applied, kind: "makeup" as const, note, at: new Date().toISOString() },
          ...prev.qadaLog,
        ].slice(0, 200),
      };
    });
  }, []);

  const addDhikr = useCallback((item: Omit<DhikrItem, "id" | "custom">) => {
    setState((prev) => ({
      ...prev,
      dhikr: [...prev.dhikr, { ...item, id: uid(), custom: true }],
    }));
  }, []);

  const updateDhikr = useCallback((id: string, patch: Partial<DhikrItem>) => {
    setState((prev) => ({
      ...prev,
      dhikr: prev.dhikr.map((d) => (d.id === id ? { ...d, ...patch, id: d.id } : d)),
    }));
  }, []);

  const removeDhikr = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      dhikr: prev.dhikr.filter((d) => d.id !== id || !d.custom),
      settings: prev.settings.tasbihId === id ? { ...prev.settings, tasbihId: "subhanallah" } : prev.settings,
    }));
  }, []);

  const bumpCount = useCallback((id: string, delta = 1) => {
    setState((prev) => {
      const today = dateKey();
      const bucket = prev.dhikrToday.date === today ? prev.dhikrToday : { date: today, counts: {} };
      const nextCount = Math.max(0, (bucket.counts[id] ?? 0) + delta);
      return {
        ...prev,
        dhikrToday: { date: today, counts: { ...bucket.counts, [id]: nextCount } },
        dhikrTotal: { ...prev.dhikrTotal, [id]: Math.max(0, (prev.dhikrTotal[id] ?? 0) + delta) },
      };
    });
  }, []);

  const resetTodayCount = useCallback((id: string) => {
    setState((prev) => {
      const today = dateKey();
      const bucket = prev.dhikrToday.date === today ? prev.dhikrToday : { date: today, counts: {} };
      const current = bucket.counts[id] ?? 0;
      return {
        ...prev,
        dhikrToday: { date: today, counts: { ...bucket.counts, [id]: 0 } },
        dhikrTotal: { ...prev.dhikrTotal, [id]: Math.max(0, (prev.dhikrTotal[id] ?? 0) - current) },
      };
    });
  }, []);

  const patchSettings = useCallback((patch: Partial<Settings>) => {
    setState((prev) => ({ ...prev, settings: { ...prev.settings, ...patch } }));
  }, []);

  const resetAll = useCallback(() => {
    const next = defaultState();
    setState(next);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo<Store>(
    () => ({
      ready,
      state,
      todayKey,
      dayOf,
      setPrayer,
      addPastQada,
      makeupQada,
      addDhikr,
      updateDhikr,
      removeDhikr,
      bumpCount,
      resetTodayCount,
      patchSettings,
      resetAll,
    }),
    [
      ready,
      state,
      todayKey,
      dayOf,
      setPrayer,
      addPastQada,
      makeupQada,
      addDhikr,
      updateDhikr,
      removeDhikr,
      bumpCount,
      resetTodayCount,
      patchSettings,
      resetAll,
    ],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}

export function qadaTotal(qada: Record<PrayerKey, number>) {
  return PRAYER_KEYS.reduce((sum, key) => sum + qada[key], 0);
}

export function dayProgress(day: DayRecord) {
  const done = PRAYER_KEYS.filter((key) => day[key].status && day[key].status !== "qada").length;
  const qada = PRAYER_KEYS.filter((key) => day[key].status === "qada").length;
  const marked = PRAYER_KEYS.filter((key) => day[key].status).length;
  return { done, qada, marked };
}
