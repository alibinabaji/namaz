"use client";

import Link from "next/link";
import { TopBar } from "@/components/AppShell";
import { IDhikr, IQada, ISettings, IStats } from "@/components/icons";
import { qadaTotal, useStore } from "@/lib/store";
import { toFa } from "@/lib/format";

export default function MorePage() {
  const { state } = useStore();
  const items = [
    { href: "/qada", title: "نماز قضا", detail: `${toFa(qadaTotal(state.qada))} مانده`, icon: IQada },
    { href: "/stats", title: "آمار و تاریخچه", detail: "نمای ماهانه نمازها", icon: IStats },
    { href: "/dhikr", title: "اذکار", detail: `${toFa(state.dhikr.length)} ذکر`, icon: IDhikr },
    { href: "/settings", title: "تنظیمات", detail: "لرزش و ذخیره محلی", icon: ISettings },
  ];

  return (
    <>
      <TopBar title="بیشتر" />
      <div className="page space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.href} href={item.href} className="card flex items-center gap-3 p-4">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-teal text-white">
                <span className="h-6 w-6">
                  <Icon />
                </span>
              </span>
              <div>
                <div className="font-semibold">{item.title}</div>
                <div className="text-sm text-[#6f675b]">{item.detail}</div>
              </div>
            </Link>
          );
        })}
      </div>
    </>
  );
}
