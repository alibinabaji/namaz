"use client";

import { useMemo, useState } from "react";
import { TopBar } from "@/components/AppShell";
import { addDays, dateKey, jalaliMonthDays, jalaliMonthLabel, jalaliParts, weekIndex } from "@/lib/dates";
import { toFa } from "@/lib/format";
import { PRAYER_META } from "@/lib/presets";
import { dayProgress, useStore } from "@/lib/store";
import { PRAYER_KEYS } from "@/lib/types";

export default function StatsPage() {
  const { state, todayKey, dayOf } = useStore();
  const [cursor, setCursor] = useState(() => new Date());
  const days = jalaliMonthDays(cursor);
  const startPad = weekIndex(days[0]);
  const today = new Date();

  const summary = useMemo(() => {
    const keys = Object.keys(state.days);
    let ontime = 0;
    let late = 0;
    let qada = 0;
    let completeDays = 0;
    for (const key of keys) {
      const day = state.days[key];
      const p = dayProgress(day);
      if (p.done === 5) completeDays += 1;
      for (const prayer of PRAYER_KEYS) {
        if (day[prayer].status === "ontime") ontime += 1;
        if (day[prayer].status === "late") late += 1;
        if (day[prayer].status === "qada") qada += 1;
      }
    }
    let streak = 0;
    for (let i = 0; i < 400; i++) {
      const key = dateKey(addDays(today, -i));
      const p = dayProgress(dayOf(key));
      if (p.done === 5) streak += 1;
      else if (key === todayKey) continue;
      else break;
    }
    return { ontime, late, qada, completeDays, streak };
  }, [state.days, dayOf, todayKey]);

  return (
    <>
      <TopBar title="تاریخچه و آمار" />
      <div className="page space-y-4">
        <div className="grid grid-cols-2 gap-2">
          <Stat title="روز کامل" value={summary.completeDays} />
          <Stat title="روزهای پیاپی" value={summary.streak} />
          <Stat title="در وقت" value={summary.ontime} />
          <Stat title="با تأخیر" value={summary.late} />
        </div>
        <div className="card p-4">
          <div className="mb-3 flex items-center justify-between">
            <button className="chip" onClick={() => setCursor(addDays(days[0], -1))}>
              ماه قبل
            </button>
            <div className="font-semibold">{jalaliMonthLabel(cursor)}</div>
            <button className="chip" onClick={() => setCursor(addDays(days[days.length - 1], 1))}>
              ماه بعد
            </button>
          </div>
          <div className="mb-1 grid grid-cols-7 text-center text-[11px] text-[#8a8173]">
            {"ش ی د س چ پ ج".split(" ").map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: startPad }).map((_, i) => (
              <div key={`p${i}`} />
            ))}
            {days.map((date) => {
              const key = dateKey(date);
              const p = dayProgress(dayOf(key));
              const cls = p.done === 5 ? "done" : p.qada ? "qada" : p.marked ? "partial" : "";
              const isToday = key === todayKey;
              return (
                <div key={key} className={`cal-cell ${cls} ${isToday ? "today" : ""}`}>
                  {toFa(jalaliParts(date).day)}
                </div>
              );
            })}
          </div>
        </div>
        <div className="card overflow-hidden">
          {PRAYER_KEYS.map((key) => {
            const count = Object.values(state.days).filter((day) => day[key].status === "ontime" || day[key].status === "late").length;
            return (
              <div key={key} className="prayer-row">
                <span>{PRAYER_META[key].title}</span>
                <span className="text-sm text-[#6f675b]">{toFa(count)} ادا</span>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function Stat({ title, value }: { title: string; value: number }) {
  return (
    <div className="card p-4 text-center">
      <div className="text-sm text-[#6f675b]">{title}</div>
      <div className="mt-1 text-2xl font-bold text-teal">{toFa(value)}</div>
    </div>
  );
}
