"use client";

import Link from "next/link";
import { useRef } from "react";
import { TopBar } from "@/components/AppShell";
import { IReset } from "@/components/icons";
import { buzz, toFa } from "@/lib/format";
import { useStore } from "@/lib/store";

export default function TasbihPage() {
  const { state, bumpCount, resetTodayCount, patchSettings } = useStore();
  const item = state.dhikr.find((d) => d.id === state.settings.tasbihId) ?? state.dhikr[0];
  const count = state.dhikrToday.counts[item.id] ?? 0;
  const target = Math.max(1, item.target);
  const percent = Math.min(100, Math.round((count / target) * 100));
  const lock = useRef(false);

  function tap() {
    if (lock.current) return;
    lock.current = true;
    bumpCount(item.id, 1);
    buzz(state.settings.vibration, count + 1 === target ? [18, 40, 18, 40, 30] : 12);
    window.setTimeout(() => {
      lock.current = false;
    }, 90);
  }

  return (
    <>
      <TopBar title="تسبیح" />
      <div className="page flex flex-col items-center">
        <select
          className="field mb-4 max-w-xs"
          value={item.id}
          onChange={(e) => patchSettings({ tasbihId: e.target.value })}
        >
          {state.dhikr.map((d) => (
            <option key={d.id} value={d.id}>
              {d.title}
            </option>
          ))}
        </select>
        <div className="mb-2 text-center">
          <div className="ayah text-2xl">{item.arabic}</div>
          <div className="mt-1 text-sm text-[#6f675b]">{item.title}</div>
        </div>
        <button className="tasbih-btn my-4" onPointerDown={tap} aria-label="افزایش شمارش">
          <div>
            <div className="text-6xl font-bold leading-none">{toFa(count)}</div>
            <div className="mt-2 text-sm opacity-80">از {toFa(target)}</div>
          </div>
        </button>
        <div className="progress-bar mb-2 w-full max-w-xs">
          <span style={{ width: `${percent}%` }} />
        </div>
        <div className="mb-4 text-sm text-[#6f675b]">پیشرفت امروز {toFa(percent)}٪ · مجموع {toFa(state.dhikrTotal[item.id] ?? 0)}</div>
        <div className="flex w-full max-w-xs gap-2">
          <button className="ghost-btn flex items-center justify-center gap-1" onClick={() => resetTodayCount(item.id)}>
            <span className="h-5 w-5">
              <IReset />
            </span>
            صفر امروز
          </button>
          <Link href="/dhikr" className="primary-btn text-center">
            مدیریت اذکار
          </Link>
        </div>
      </div>
    </>
  );
}
