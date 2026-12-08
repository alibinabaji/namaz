"use client";

import Link from "next/link";
import { DateCard } from "@/components/DateCard";
import { TimesCard } from "@/components/TimesCard";
import { IDhikr, IPrayer, IQada, IQuran, IStats, ITasbih, IconRing } from "@/components/icons";
import { PRAYER_META } from "@/lib/presets";
import { dayProgress, qadaTotal, useStore } from "@/lib/store";
import { PRAYER_KEYS } from "@/lib/types";
import { toFa } from "@/lib/format";

const ITEMS = [
  { href: "/namaz", title: "نماز امروز", icon: IPrayer },
  { href: "/qada", title: "نماز قضا", icon: IQada },
  { href: "/tasbih", title: "تسبیح", icon: ITasbih },
  { href: "/dhikr", title: "اذکار", icon: IDhikr },
  { href: "/quran", title: "قرآن", icon: IQuran },
  { href: "/stats", title: "آمار", icon: IStats },
];

export default function HomePage() {
  const { state, todayKey, dayOf, patchSettings } = useStore();
  const today = dayOf(todayKey);
  const progress = dayProgress(today);
  const pending = qadaTotal(state.qada);

  return (
    <>
      <header className="ornament-header flex items-center justify-between">
        <div className="text-[15px] font-semibold">برنامه عبادات روزانه</div>
        <span className="rounded-full bg-white/15 px-2 py-1 text-xs">نماز</span>
      </header>
      <DateCard />
      <TimesCard cityId={state.settings.cityId} onCity={(id) => patchSettings({ cityId: id })} />
      <div className="icon-grid">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="icon-item">
              <IconRing>
                <Icon />
              </IconRing>
              {item.title}
            </Link>
          );
        })}
      </div>
      <section className="mx-4 mb-4 mt-2 card p-4">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-[#6f675b]">وضعیت امروز</span>
          <span>{toFa(progress.done)} از ۵</span>
        </div>
        <div className="progress-bar mb-3">
          <span style={{ width: `${(progress.done / 5) * 100}%` }} />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {PRAYER_KEYS.map((key) => {
            const status = today[key].status;
            const cls = status === "ontime" ? "ok" : status === "late" ? "warn" : status === "qada" ? "bad" : "ghost";
            return (
              <span key={key} className={`chip ${cls}`}>
                {PRAYER_META[key].title}
              </span>
            );
          })}
        </div>
        <Link href="/qada" className="mt-3 block text-sm text-teal">
          نمازهای قضا: {toFa(pending)}
        </Link>
      </section>
    </>
  );
}
