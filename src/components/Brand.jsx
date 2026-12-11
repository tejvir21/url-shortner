import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

export function BrandMark({ className }) {
  return (
    <span className={cn("relative inline-flex size-9 items-center justify-center", className)}>
      <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-chart-1 via-chart-3 to-chart-2 opacity-90 blur-[6px]" />
      <svg viewBox="0 0 36 36" className="relative size-9" aria-hidden="true">
        <defs>
          <linearGradient id="tinywrap-mark" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop stopColor="var(--chart-1)" />
            <stop offset="0.55" stopColor="var(--chart-3)" />
            <stop offset="1" stopColor="var(--chart-2)" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="34" height="34" rx="10" fill="url(#tinywrap-mark)" />
        <path
          d="M14.4 21.6 21.6 14.4M13.2 17.4l-1.7 1.7a4.1 4.1 0 0 0 5.8 5.8l1.7-1.7M22.8 18.6l1.7-1.7a4.1 4.1 0 0 0-5.8-5.8l-1.7 1.7"
          fill="none"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export default function Brand({ compact = false, className, to = "/" }) {
  return (
    <Link to={to} className={cn("group inline-flex items-center gap-2.5", className)}>
      <BrandMark className="transition-transform duration-300 group-hover:scale-110" />
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight">
          Tiny<span className="text-gradient">Wrap</span>
        </span>
      )}
    </Link>
  );
}
