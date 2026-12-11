import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatNumber } from "@/lib/format";

export default function StatCard({ icon: Icon, label, value, hint, trend, accent = "chart-1", className }) {
  const positive = Number(trend) >= 0;

  return (
    <div className={cn("surface card-hover relative overflow-hidden rounded-2xl p-5", className)}>
      <div
        className="pointer-events-none absolute -right-8 -top-8 size-28 rounded-full opacity-20 blur-2xl"
        style={{ background: `var(--${accent})` }}
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
          <p className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">
            {formatNumber(value)}
          </p>
        </div>
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border"
          style={{
            color: `var(--${accent})`,
            borderColor: `color-mix(in oklch, var(--${accent}) 25%, transparent)`,
            background: `color-mix(in oklch, var(--${accent}) 12%, transparent)`,
          }}
        >
          {Icon && <Icon className="size-[18px]" />}
        </span>
      </div>
      {(hint || trend !== undefined) && (
        <div className="relative mt-4 flex items-center gap-2 text-xs">
          {trend !== undefined && (
            <span className={cn(
              "inline-flex items-center gap-0.5 font-semibold",
              positive ? "text-success" : "text-destructive"
            )}>
              {positive ? <ArrowUpRight className="size-3.5" /> : <ArrowDownRight className="size-3.5" />}
              {Math.abs(Number(trend))}%
            </span>
          )}
          {hint && <span className="truncate text-muted-foreground">{hint}</span>}
        </div>
      )}
    </div>
  );
}
