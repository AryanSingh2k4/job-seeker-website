import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <rect width="40" height="40" rx="12.8" fill="url(#jobseeker-mark-fill)" />
      <rect
        x="0.6"
        y="0.6"
        width="38.8"
        height="38.8"
        rx="12.2"
        stroke="#ffffff"
        strokeOpacity="0.18"
      />
      <rect x="7.15" y="7.15" width="25.7" height="25.7" rx="7.15" fill="#c9c9cc" />
      <circle cx="20" cy="20" r="4.3" fill="#151515" />
      <defs>
        <linearGradient id="jobseeker-mark-fill" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#48484e" />
          <stop offset="0.55" stopColor="#333338" />
          <stop offset="1" stopColor="#242426" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "font-display text-[26px] leading-none tracking-[-0.03em] text-ink",
        className
      )}
    >
      JobSeeker
    </span>
  );
}
