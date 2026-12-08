export function IconRing({ children }: { children: React.ReactNode }) {
  return (
    <span className="icon-ring">
      <span className="icon-disc">{children}</span>
    </span>
  );
}

const stroke = {
  className: "h-full w-full",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IHome() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M4 11.2 12 4.5l8 6.7V20a1 1 0 0 1-1 1h-5.2v-6.2H10.2V21H5a1 1 0 0 1-1-1z" />
    </svg>
  );
}

export function IPrayer() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M12 21c4.2-2.4 7-5.8 7-10.1A7 7 0 0 0 5 10.9C5 15.2 7.8 18.6 12 21Z" />
      <path d="M9.2 11.2c.6 1.6 2 2.6 2.8 2.6s2.2-1 2.8-2.6" />
    </svg>
  );
}

export function ITasbih() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <circle cx="12" cy="12" r="3.2" />
      <circle cx="12" cy="4.6" r="1.2" />
      <circle cx="17.8" cy="7.4" r="1.2" />
      <circle cx="19.2" cy="13" r="1.2" />
      <circle cx="15.6" cy="18.2" r="1.2" />
      <circle cx="8.4" cy="18.2" r="1.2" />
      <circle cx="4.8" cy="13" r="1.2" />
      <circle cx="6.2" cy="7.4" r="1.2" />
    </svg>
  );
}

export function IQuran() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M4.5 6.2c2.4-1.1 4.7-.4 7.5.8 2.8-1.2 5.1-1.9 7.5-.8V18c-2.4-1.1-4.7-.4-7.5.8-2.8-1.2-5.1-1.9-7.5-.8Z" />
      <path d="M12 7.2V18.6" />
    </svg>
  );
}

export function IMore() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <circle cx="6.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="17.5" cy="12" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IQada() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v4.4l3 1.7" />
    </svg>
  );
}

export function IStats() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M5 19V10.5M12 19V5M19 19v-7.5" />
    </svg>
  );
}

export function IDhikr() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M8 6.5h11M8 12h11M8 17.5h8" />
      <circle cx="4.4" cy="6.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.4" cy="12" r="1" fill="currentColor" stroke="none" />
      <circle cx="4.4" cy="17.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function ISettings() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.8v2.2M12 18v2.2M4.9 6.6l1.6 1.6M17.5 15.8l1.6 1.6M3.8 12h2.2M18 12h2.2M4.9 17.4l1.6-1.6M17.5 8.2l1.6-1.6" />
    </svg>
  );
}

export function IBack() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </svg>
  );
}

export function ICheck() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M5 12.5 9.5 17 19 7.5" />
    </svg>
  );
}

export function IUser() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <circle cx="12" cy="8.2" r="3.2" />
      <path d="M5.2 19.2c1.2-3.1 3.6-4.6 6.8-4.6s5.6 1.5 6.8 4.6" />
    </svg>
  );
}

export function IPlus() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M12 5.5v13M5.5 12h13" />
    </svg>
  );
}

export function IReset() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...stroke}>
      <path d="M4.8 12a7.2 7.2 0 1 0 2.1-5.1L4.8 8.4" />
    </svg>
  );
}
