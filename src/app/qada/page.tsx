"use client";

import { useState } from "react";
import { TopBar } from "@/components/AppShell";
import { toFa } from "@/lib/format";
import { PRAYER_META } from "@/lib/presets";
import { qadaTotal, useStore } from "@/lib/store";
import type { PrayerKey } from "@/lib/types";
import { PRAYER_KEYS } from "@/lib/types";

export default function QadaPage() {
  const { state, addPastQada, makeupQada } = useStore();
  const [mode, setMode] = useState<"past" | "makeup">("makeup");
  const [prayer, setPrayer] = useState<PrayerKey>("fajr");
  const [count, setCount] = useState(1);
  const [note, setNote] = useState("");
  const total = qadaTotal(state.qada);

  function submit() {
    if (mode === "past") addPastQada(prayer, count, note || undefined);
    else makeupQada(prayer, count, note || undefined);
    setNote("");
    setCount(1);
  }

  return (
    <>
      <TopBar title="نمازهای قضا" />
      <div className="page space-y-4">
        <div className="card p-4 text-center">
          <div className="text-sm text-[#6f675b]">مانده برای جبران</div>
          <div className="mt-1 text-4xl font-bold text-teal">{toFa(total)}</div>
        </div>
        <div className="grid grid-cols-5 gap-2">
          {PRAYER_KEYS.map((key) => (
            <div key={key} className="card px-1 py-3 text-center">
              <div className="text-xs text-[#6f675b]">{PRAYER_META[key].title}</div>
              <div className="mt-1 text-lg font-semibold">{toFa(state.qada[key])}</div>
            </div>
          ))}
        </div>
        <div className="card p-4 space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <button className={`ghost-btn ${mode === "makeup" ? "border-teal text-teal" : ""}`} onClick={() => setMode("makeup")}>
              ثبت جبران
            </button>
            <button className={`ghost-btn ${mode === "past" ? "border-teal text-teal" : ""}`} onClick={() => setMode("past")}>
              ثبت قضاهای گذشته
            </button>
          </div>
          <select className="field" value={prayer} onChange={(e) => setPrayer(e.target.value as PrayerKey)}>
            {PRAYER_KEYS.map((key) => (
              <option key={key} value={key}>
                {PRAYER_META[key].title}
              </option>
            ))}
          </select>
          <input
            className="field"
            type="number"
            min={1}
            value={count}
            onChange={(e) => setCount(Math.max(1, Number(e.target.value) || 1))}
          />
          <input
            className="field"
            placeholder="یادداشت اختیاری"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <button className="primary-btn" onClick={submit}>
            {mode === "past" ? "افزودن به قضا" : "ثبت جبران"}
          </button>
        </div>
        <div className="space-y-2">
          <div className="text-sm text-[#6f675b]">تاریخچه</div>
          {state.qadaLog.length === 0 && <div className="card p-4 text-sm text-[#8a8173]">هنوز موردی ثبت نشده.</div>}
          {state.qadaLog.slice(0, 20).map((entry) => (
            <div key={entry.id} className="card flex items-center justify-between p-3 text-sm">
              <div>
                <div className="font-medium">
                  {entry.kind === "makeup" ? "جبران" : entry.kind === "past" ? "قضا گذشته" : "قضا امروز"} {PRAYER_META[entry.prayer].title}
                </div>
                <div className="text-xs text-[#8a8173]">
                  {new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" }).format(new Date(entry.at))}
                  {entry.note ? ` · ${entry.note}` : ""}
                </div>
              </div>
              <span className={`chip ${entry.delta < 0 ? "ok" : "bad"}`}>
                {entry.delta > 0 ? "+" : ""}
                {toFa(entry.delta)}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
