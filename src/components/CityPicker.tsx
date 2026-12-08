"use client";

import { useMemo, useState } from "react";
import { cityById, searchCities } from "@/lib/cities";

export function CityPicker({
  cityId,
  onSelect,
  onClose,
}: {
  cityId: string;
  onSelect: (id: string) => void;
  onClose: () => void;
}) {
  const [q, setQ] = useState("");
  const current = cityById(cityId);
  const list = useMemo(() => searchCities(q), [q]);

  return (
    <div className="sheet-backdrop" onClick={onClose}>
      <div className="sheet max-h-[80dvh] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <div className="mb-3 text-center font-semibold">انتخاب شهر</div>
        <input
          className="field mb-3"
          autoFocus
          placeholder="جستجوی شهر"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <div className="max-h-[52dvh] overflow-y-auto">
          {list.map((city) => (
            <button
              key={city.id}
              className={`prayer-row w-full text-right ${city.id === current.id ? "text-teal" : ""}`}
              onClick={() => {
                onSelect(city.id);
                onClose();
              }}
            >
              <span className="font-medium">{city.name}</span>
              {city.id === current.id && <span className="text-xs">انتخاب‌شده</span>}
            </button>
          ))}
          {list.length === 0 && <div className="py-6 text-center text-sm text-[#8a8173]">شهری پیدا نشد.</div>}
        </div>
      </div>
    </div>
  );
}
