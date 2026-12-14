export function LogoMark({ className = "h-11 w-11" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <rect width="48" height="48" rx="6" fill="#0F2A44" />
      <path d="M12 34V14.5L24 24.5L36 14.5V34" fill="none" stroke="#fff" strokeWidth="4.2" strokeLinejoin="miter" strokeLinecap="square" />
      <rect x="9" y="37" width="30" height="3.4" fill="#E8591A" />
      <rect x="22" y="29" width="4" height="8" fill="#E8591A" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark className="h-10 w-10 sm:h-11 sm:w-11" />
      <span className="whitespace-nowrap leading-none">
        <span className={`block font-display text-[1.15rem] font-extrabold sm:text-[1.35rem] tracking-tight ${light ? "text-white" : "text-navy-900"}`}>
          M S <span className={light ? "text-accent-light" : "text-accent"}>Construction</span>
        </span>
        <span className={`mt-1 block text-[0.55rem] font-semibold uppercase tracking-[0.16em] sm:text-[0.62rem] sm:tracking-[0.2em] ${light ? "text-white/60" : "text-muted"}`}>
          Civil · Manpower · Plumbing
        </span>
      </span>
    </span>
  );
}
