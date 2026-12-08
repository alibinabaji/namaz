"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { TopBar } from "@/components/AppShell";
import { toFa } from "@/lib/format";
import { useStore } from "@/lib/store";
import type { SurahMeta, Verse } from "@/lib/types";

export default function SurahPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { state, patchSettings } = useStore();
  const [verses, setVerses] = useState<Verse[]>([]);
  const [meta, setMeta] = useState<SurahMeta | null>(null);
  const [showFa, setShowFa] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`/quran/${id}.json`)
      .then((r) => r.json())
      .then(setVerses)
      .catch(() => setVerses([]));
    fetch("/quran/meta.json")
      .then((r) => r.json())
      .then((list: SurahMeta[]) => setMeta(list.find((s) => s.id === id) ?? null));
  }, [id]);

  useEffect(() => {
    if (!id || !verses.length) return;
    patchSettings({ lastRead: { surah: id, ayah: 1 } });
  }, [id, verses.length, patchSettings]);

  return (
    <>
      <TopBar title={meta ? `سوره ${meta.fa}` : "قرآن"} back="/quran" />
      <div className="page space-y-3">
        <div className="flex items-center gap-2">
          <button className={`chip ${showFa ? "ok" : ""}`} onClick={() => setShowFa((v) => !v)}>
            ترجمه
          </button>
          <input
            className="field !w-28 !py-1"
            type="range"
            min={22}
            max={40}
            value={state.settings.quranFont}
            onChange={(e) => patchSettings({ quranFont: Number(e.target.value) })}
          />
          <div className="mr-auto flex gap-2 text-sm">
            {id > 1 && (
              <Link href={`/quran/${id - 1}`} className="chip">
                قبلی
              </Link>
            )}
            {id < 114 && (
              <Link href={`/quran/${id + 1}`} className="chip">
                بعدی
              </Link>
            )}
          </div>
        </div>
        {id !== 1 && id !== 9 && (
          <div className="ayah text-center text-2xl text-teal">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>
        )}
        <div className="card p-4">
          {verses.map((v) => (
            <article
              key={v.n}
              className="border-b border-[#f0e6d0] py-3 last:border-0"
              onClick={() => patchSettings({ lastRead: { surah: id, ayah: v.n } })}
            >
              <p className="ayah text-right text-teal" style={{ fontSize: state.settings.quranFont }}>
                {v.a}
                <span className="mx-1 inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-teal-soft align-middle text-xs text-teal">
                  {toFa(v.n)}
                </span>
              </p>
              {showFa && <p className="mt-2 text-sm leading-7 text-[#5c5346]">{v.f}</p>}
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
