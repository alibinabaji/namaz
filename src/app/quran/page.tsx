"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { TopBar } from "@/components/AppShell";
import { toFa } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { SurahMeta } from "@/lib/types";

export default function QuranIndexPage() {
  const { state } = useStore();
  const [meta, setMeta] = useState<SurahMeta[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    fetch("/quran/meta.json")
      .then((r) => r.json())
      .then(setMeta)
      .catch(() => setMeta([]));
  }, []);

  const filtered = useMemo(() => {
    const n = q.trim();
    if (!n) return meta;
    return meta.filter(
      (s) => s.fa.includes(n) || s.ar.includes(n) || String(s.id) === n || toFa(s.id) === n,
    );
  }, [meta, q]);

  return (
    <>
      <TopBar title="قرآن کریم" />
      <div className="page space-y-3">
        {state.settings.lastRead && (
          <Link href={`/quran/${state.settings.lastRead.surah}`} className="card block p-4">
            <div className="text-sm text-[#6f675b]">ادامه تلاوت</div>
            <div className="font-semibold">
              سوره {meta.find((s) => s.id === state.settings.lastRead?.surah)?.fa ?? toFa(state.settings.lastRead.surah)} · آیه {toFa(state.settings.lastRead.ayah)}
            </div>
          </Link>
        )}
        <input className="field" placeholder="جستجوی سوره" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="card overflow-hidden">
          {filtered.map((s) => (
            <Link key={s.id} href={`/quran/${s.id}`} className="prayer-row">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-teal-soft text-sm text-teal">{toFa(s.id)}</span>
                <div>
                  <div className="font-semibold">{s.fa}</div>
                  <div className="text-xs text-[#8a8173]">
                    {s.place} · {toFa(s.ayahs)} آیه
                  </div>
                </div>
              </div>
              <div className="ayah text-lg text-teal">{s.ar.replace("سُوْرَةُ ", "")}</div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
