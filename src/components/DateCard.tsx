import { formatHijri, formatJalali, weekdayDhikr } from "@/lib/dates";

export function DateCard({ date = new Date() }: { date?: Date }) {
  const j = formatJalali(date);
  return (
    <section className="date-card px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <div className="text-[42px] font-bold leading-none text-[#7a6230]">{j.day}</div>
          <div className="text-sm leading-6 text-[#7a6230]">
            <div>{j.monthYear}</div>
            <div>{j.weekday}</div>
          </div>
        </div>
        <div className="max-w-[58%] text-left text-[13px] leading-6 text-[#8a7340]">
          <div>{formatHijri(date)}</div>
          <div className="opacity-80">{weekdayDhikr(date)}</div>
        </div>
      </div>
    </section>
  );
}
