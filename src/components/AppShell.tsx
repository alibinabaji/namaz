"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { StoreProvider } from "@/lib/store";
import { IHome, IMore, IPrayer, IQuran, ITasbih } from "./icons";

const NAV = [
  { href: "/", label: "خانه", icon: IHome, match: (p: string) => p === "/" },
  { href: "/namaz", label: "نماز", icon: IPrayer, match: (p: string) => p.startsWith("/namaz") || p.startsWith("/qada") || p.startsWith("/stats") },
  { href: "/tasbih", label: "تسبیح", icon: ITasbih, match: (p: string) => p.startsWith("/tasbih") || p.startsWith("/dhikr"), center: true },
  { href: "/quran", label: "قرآن", icon: IQuran, match: (p: string) => p.startsWith("/quran") },
  { href: "/more", label: "بیشتر", icon: IMore, match: (p: string) => p.startsWith("/more") || p.startsWith("/settings") },
];

function BottomNav() {
  const path = usePathname();
  return (
    <nav className="bottom-nav">
      <div className="bottom-nav-inner">
        {NAV.map((item) => {
          const active = item.match(path);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-btn ${item.center ? "nav-center" : ""} ${active ? "active" : ""}`}
            >
              {item.center ? (
                <span>
                  <Icon />
                </span>
              ) : (
                <Icon />
              )}
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <div className="app-frame">
        <div className="app-shell">
          <div className="app-content">{children}</div>
          <BottomNav />
        </div>
      </div>
    </StoreProvider>
  );
}

export function TopBar({ title, back }: { title: string; back?: string }) {
  return (
    <header className="ornament-header flex items-center justify-between gap-3">
      <div className="text-[15px] font-semibold tracking-wide">{title}</div>
      {back ? (
        <Link href={back} className="rounded-full bg-white/15 px-3 py-1 text-sm">
          بازگشت
        </Link>
      ) : (
        <span className="text-xs opacity-80">نماز</span>
      )}
    </header>
  );
}
