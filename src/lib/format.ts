const FA = "۰۱۲۳۴۵۶۷۸۹";

export function toFa(value: number | string): string {
  return String(value).replace(/\d/g, (d) => FA[Number(d)] ?? d);
}

export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
}

export function uid(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function buzz(enabled: boolean, pattern: number | number[] = 12) {
  if (!enabled || typeof navigator === "undefined" || !navigator.vibrate) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    /* ignored */
  }
}
