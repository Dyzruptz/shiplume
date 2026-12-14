export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-semibold tracking-tight ${className}`}>
      <svg width="28" height="28" viewBox="0 0 32 32" aria-hidden>
        <defs>
          <linearGradient id="trail" x1="0" x2="1">
            <stop offset="0%" stopColor="var(--sea)" stopOpacity="0.2" />
            <stop offset="100%" stopColor="var(--glow)" />
          </linearGradient>
        </defs>
        <path
          d="M4 26 C 10 14, 16 26, 20 16 S 26 6, 28 6"
          fill="none"
          stroke="url(#trail)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="28" cy="6" r="3.2" fill="var(--glow)" />
        <circle cx="28" cy="6" r="6" fill="var(--glow)" opacity="0.25" />
      </svg>
      <span>
        Ship<span className="text-glow">lume</span>
      </span>
    </span>
  );
}
