"use client";

import { useMemo, useState } from "react";
import { TopBar } from "@/components/AppShell";
import { DateCard } from "@/components/DateCard";
import { TimesCard } from "@/components/TimesCard";
import { addDays, dateKey, parseDateKey } from "@/lib/dates";
import { cityById } from "@/lib/cities";
import { formatTime } from "@/lib/format";
import { PRAYER_META, STATUS_META } from "@/lib/presets";
import { dayProgress, useStore } from "@/lib/store";
import { buildTimes, prayerTime } from "@/lib/times";
import type { PrayerKey, PrayerStatus } from "@/lib/types";
import { PRAYER_KEYS } from "@/lib/types";
import { toFa } from "@/lib/format";

const WEEKDAY_LETTER = ["ی", "د", "س", "چ", "پ", "ج", "ش"];

export default function NamazPage() {
  const { todayKey, dayOf, setPrayer, state, patchSettings } = useStore();
  const [selected, setSelected] = useState(todayKey);
  const day = dayOf(selected);
  const date = parseDateKey(selected);
  const progress = dayProgress(day);
  const [open, setOpen] = useState<PrayerKey | null>(null);
  const isFuture = selected > todayKey;

  const week = useMemo(
    () => Array.from({ length: 7 }, (_, i) => dateKey(addDays(parseDateKey(todayKey), -i))),
    [todayKey],
  );
  const times = useMemo(
    () => buildTimes(cityById(state.settings.cityId), parseDateKey(selected)),
    [state.settings.cityId, selected],
  );

  return (
    <>
      <TopBar title="نمازهای روزانه" />
      <DateCard date={date} />
      <TimesCard cityId={state.settings.cityId} date={date} onCity={(id) => patchSettings({ cityId: id })} />
      <div className="page">
        <div className="mb-3 grid grid-cols-7 gap-1.5">
          {week.map((key) => {
            const d = parseDateKey(key);
            const active = key === selected;
            return (
              <button
                key={key}
                onClick={() => setSelected(key)}
                className={`flex min-w-0 flex-col items-center rounded-2xl px-1 py-2.5 leading-tight ${
                  active ? "bg-teal text-white" : "bg-white/80 text-[#6b6256]"
                }`}
              >
                <span className="text-[11px] opacity-80">{WEEKDAY_LETTER[d.getDay()]}</span>
                <span className="mt-0.5 text-base font-semibold">
                  {new Intl.DateTimeFormat("fa-IR-u-ca-persian", { day: "numeric" }).format(d)}
                </span>
              </button>
            );
          })}
        </div>
        <div className="mb-3 text-sm text-[#6f675b]">
          {toFa(progress.done)} نماز ادا شده · {toFa(progress.qada)} قضا
        </div>
        <div className="card overflow-hidden">
          {PRAYER_KEYS.map((key) => {
            const status = day[key].status;
            const meta = status ? STATUS_META[status] : null;
            return (
              <button
                key={key}
                className="prayer-row w-full text-right"
                disabled={isFuture}
                onClick={() => setOpen(key)}
              >
                <div>
                  <div className="font-semibold">{PRAYER_META[key].title}</div>
                  <div className="text-xs text-[#8a8173]">
                    {formatTime(prayerTime(times, key))} · {PRAYER_META[key].rakat}
                  </div>
                </div>
                <span className={`chip ${meta ? meta.tone : "ghost"}`}>
                  {meta ? meta.title : isFuture ? "هنوز نرسیده" : "ثبت نشده"}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      {open && (
        <StatusSheet
          prayer={open}
          current={day[open].status}
          onClose={() => setOpen(null)}
          onPick={(status) => {
            setPrayer(selected, open, status);
            setOpen(null);
          }}
        />
      )}
    </>
  );
}

function StatusSheet({
  prayer,
  current,
  onClose,
  onPick,
}: {
  prayer: PrayerKey;
  current: PrayerStatus | null;
  onClose: () => void;
  onPick: (status: PrayerStatus | null) => void;
}) {
  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="mb-3 text-center font-semibold">وضعیت نماز {PRAYER_META[prayer].title}</div>
        {(["ontime", "late", "qada"] as PrayerStatus[]).map((status) => (
          <button
            key={status}
            className={`mb-2 ghost-btn ${current === status ? "border-teal text-teal" : ""}`}
            onClick={() => onPick(status)}
          >
            {STATUS_META[status].title}
          </button>
        ))}
        <button className="ghost-btn text-[#8a8173]" onClick={() => onPick(null)}>
          پاک کردن وضعیت
        </button>
      </div>
    </div>
  );
}
