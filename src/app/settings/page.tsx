"use client";

import { useState } from "react";
import { TopBar } from "@/components/AppShell";
import { CityPicker } from "@/components/CityPicker";
import { cityById } from "@/lib/cities";
import { useStore } from "@/lib/store";

export default function SettingsPage() {
  const { state, patchSettings, resetAll } = useStore();
  const [openCity, setOpenCity] = useState(false);

  return (
    <>
      <TopBar title="تنظیمات" />
      <div className="page space-y-3">
        <button className="card flex w-full items-center justify-between p-4 text-right" onClick={() => setOpenCity(true)}>
          <div>
            <div className="font-semibold">شهر برای اوقات شرعی</div>
            <div className="text-sm text-[#6f675b]">محاسبه به روش مؤسسه ژئوفیزیک تهران</div>
          </div>
          <span className="text-teal">{cityById(state.settings.cityId).name}</span>
        </button>
        <label className="card flex items-center justify-between p-4">
          <div>
            <div className="font-semibold">لرزش تسبیح</div>
            <div className="text-sm text-[#6f675b]">با هر شمارش، بازخورد لمسی</div>
          </div>
          <input
            type="checkbox"
            checked={state.settings.vibration}
            onChange={(e) => patchSettings({ vibration: e.target.checked })}
          />
        </label>
        <div className="card p-4 text-sm leading-7 text-[#5c5346]">
          همه نمازها، قضاها و اذکار فقط روی همین مرورگر ذخیره می‌شوند و به سرور فرستاده نمی‌شوند.
        </div>
        <button
          className="ghost-btn text-[#b54a4a]"
          onClick={() => {
            if (confirm("همه داده‌های این دستگاه پاک شود؟")) resetAll();
          }}
        >
          پاک کردن داده‌های محلی
        </button>
      </div>
      {openCity && (
        <CityPicker
          cityId={state.settings.cityId}
          onSelect={(id) => patchSettings({ cityId: id })}
          onClose={() => setOpenCity(false)}
        />
      )}
    </>
  );
}
