"use client";

import { useMemo, useState } from "react";
import { cityById } from "@/lib/cities";
import { formatTime } from "@/lib/format";
import { STRIP_SLOTS, buildTimes } from "@/lib/times";
import { CityPicker } from "./CityPicker";

export function TimesCard({
  cityId,
  date = new Date(),
  onCity,
}: {
  cityId: string;
  date?: Date;
  onCity: (id: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const city = cityById(cityId);
  const times = useMemo(() => buildTimes(city, date), [city, date]);

  return (
    <>
      <section className="mx-4 mb-3 card overflow-hidden">
        <div className="flex items-center justify-between px-4 pb-1 pt-3">
          <span className="text-sm text-[#6f675b]">اوقات شرعی</span>
          <button className="text-sm text-teal" onClick={() => setOpen(true)}>
            {city.name}
          </button>
        </div>
        <div className="times-strip">
          {STRIP_SLOTS.map((slot) => (
            <div key={slot.key} className="times-cell">
              <div className="text-[11px] text-[#8a8173]">{slot.title}</div>
              <div className="mt-0.5 text-[13px] font-semibold tabular-nums">{formatTime(times[slot.key])}</div>
            </div>
          ))}
        </div>
      </section>
      {open && <CityPicker cityId={cityId} onSelect={onCity} onClose={() => setOpen(false)} />}
    </>
  );
}
