import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
      className={cn("h-9 w-9", className)}
    >
      <rect width="40" height="40" rx="11.5" fill="url(#seal-fill)" />
      <rect
        x="0.6"
        y="0.6"
        width="38.8"
        height="38.8"
        rx="11"
        stroke="#f4f1e9"
        strokeOpacity="0.22"
      />
      <circle
        cx="20"
        cy="20"
        r="12.4"
        stroke="#191814"
        strokeOpacity="0.26"
        strokeWidth="1"
        strokeDasharray="1.4 2.1"
      />
      <path
        d="M13.6 20.4l4.25 4.25 8.75-9.1"
        stroke="#191814"
        strokeWidth="2.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <defs>
        <linearGradient id="seal-fill" x1="4" y1="2" x2="36" y2="38" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f3c489" />
          <stop offset="0.55" stopColor="#e3a55f" />
          <stop offset="1" stopColor="#c88742" />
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