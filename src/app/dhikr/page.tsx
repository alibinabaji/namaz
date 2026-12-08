"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { TopBar } from "@/components/AppShell";
import { toFa } from "@/lib/format";
import { DHIKR_CATEGORIES } from "@/lib/presets";
import { useStore } from "@/lib/store";

export default function DhikrPage() {
  const { state, addDhikr, updateDhikr, removeDhikr, patchSettings } = useStore();
  const [cat, setCat] = useState<string>("همه");
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [arabic, setArabic] = useState("");
  const [target, setTarget] = useState(100);

  const items = useMemo(() => {
    if (cat === "همه") return state.dhikr;
    return state.dhikr.filter((d) => d.category === cat);
  }, [state.dhikr, cat]);

  function save() {
    if (!title.trim()) return;
    addDhikr({
      title: title.trim(),
      arabic: arabic.trim() || title.trim(),
      category: "شخصی",
      target: Math.max(1, target),
    });
    setTitle("");
    setArabic("");
    setTarget(100);
    setOpen(false);
  }

  return (
    <>
      <TopBar title="مجموعه اذکار" />
      <div className="page space-y-3">
        <div className="flex gap-1 overflow-x-auto pb-1">
          {["همه", ...DHIKR_CATEGORIES].map((name) => (
            <button key={name} className={`chip ${cat === name ? "ok" : ""}`} onClick={() => setCat(name)}>
              {name}
            </button>
          ))}
        </div>
        {items.map((item) => {
          const today = state.dhikrToday.counts[item.id] ?? 0;
          const percent = Math.min(100, Math.round((today / Math.max(1, item.target)) * 100));
          return (
            <div key={item.id} className="card p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="ayah text-lg text-teal">{item.arabic}</div>
                </div>
                <Link
                  href="/tasbih"
                  className="chip ok"
                  onClick={() => patchSettings({ tasbihId: item.id })}
                >
                  شمارش
                </Link>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="text-xs text-[#8a8173]">هدف روزانه</span>
                <input
                  className="field !w-20 !py-1"
                  type="number"
                  min={1}
                  value={item.target}
                  onChange={(e) => updateDhikr(item.id, { target: Math.max(1, Number(e.target.value) || 1) })}
                />
                <span className="mr-auto text-sm">{toFa(today)} / {toFa(item.target)}</span>
              </div>
              <div className="progress-bar mt-2">
                <span style={{ width: `${percent}%` }} />
              </div>
              {item.custom && (
                <button className="mt-2 text-xs text-[#b54a4a]" onClick={() => removeDhikr(item.id)}>
                  حذف ذکر شخصی
                </button>
              )}
            </div>
          );
        })}
        <button className="primary-btn" onClick={() => setOpen(true)}>
          افزودن ذکر شخصی
        </button>
      </div>
      {open && (
        <div className="sheet-backdrop" onClick={() => setOpen(false)}>
          <div className="sheet space-y-3" onClick={(e) => e.stopPropagation()}>
            <div className="sheet-handle" />
            <div className="text-center font-semibold">ذکر جدید</div>
            <input className="field" placeholder="عنوان فارسی" value={title} onChange={(e) => setTitle(e.target.value)} />
            <input className="field" placeholder="متن عربی" value={arabic} onChange={(e) => setArabic(e.target.value)} dir="rtl" />
            <input className="field" type="number" min={1} value={target} onChange={(e) => setTarget(Number(e.target.value) || 1)} />
            <button className="primary-btn" onClick={save}>
              ذخیره
            </button>
          </div>
        </div>
      )}
    </>
  );
}
