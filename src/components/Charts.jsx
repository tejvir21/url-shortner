import { useId } from "react";
import { cn } from "@/lib/utils";
import { CHART_COLORS, formatNumber } from "@/lib/format";

export function LineChart({ data = [], height = 180, className }) {
  const gradientId = useId().replace(/:/g, "");
  const values = data.map((item) => Number(item.clicks) || 0);
  const max = Math.max(1, ...values);
  const width = 600;
  const chartBottom = height - 18;
  const points = values.map((value, i) => ({
    x: values.length === 1 ? width : (i / (values.length - 1)) * width,
    y: chartBottom - (value / max) * (height - 38),
  }));
  const linePath = points.length
    ? points.map((point, i) => `${i === 0 ? "M" : "L"} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(" ")
    : "";
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${chartBottom} L ${points[0].x} ${chartBottom} Z`
    : "";

  return (
    <div className={cn("relative w-full", className)}>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
        <defs>
          <linearGradient id={`area-${gradientId}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((ratio) => (
          <line
            key={ratio}
            x1="0"
            x2={width}
            y1={chartBottom - ratio * (height - 38)}
            y2={chartBottom - ratio * (height - 38)}
            stroke="var(--border)"
            strokeDasharray="4 6"
          />
        ))}
        {areaPath && <path d={areaPath} fill={`url(#area-${gradientId})`} />}
        {linePath && (
          <path
            d={linePath}
            fill="none"
            stroke="var(--chart-1)"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        )}
        {points.map((point, i) => (
          <circle
            key={i}
            cx={point.x}
            cy={point.y}
            r="3"
            fill="var(--card)"
            stroke="var(--chart-1)"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between text-[10px] text-muted-foreground">
        <span>{max} clicks</span>
      </div>
      {data.length > 0 && (
        <div className="mt-1 flex justify-between text-[10px] text-muted-foreground">
          <span>{data[0]?.date}</span>
          <span>{data[Math.floor(data.length / 2)]?.date}</span>
          <span>{data[data.length - 1]?.date}</span>
        </div>
      )}
    </div>
  );
}

export function DonutChart({ data = [], size = 150, label = "Total", className }) {
  const total = data.reduce((sum, item) => sum + (Number(item.value) || 0), 0);
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn("flex flex-col items-center gap-3", className)}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg viewBox="0 0 140 140" className="size-full -rotate-90">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--muted)" strokeWidth="14" opacity="0.45" />
          {data.map((item, index) => {
            const value = Number(item.value) || 0;
            const length = total ? (value / total) * circumference : 0;
            const dashOffset = offset;
            offset += length;
            return (
              <circle
                key={`${item.name}-${index}`}
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                stroke={CHART_COLORS[index % CHART_COLORS.length]}
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${Math.max(length - 3, 0)} ${circumference}`}
                strokeDashoffset={-dashOffset}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-2xl font-bold">{formatNumber(total)}</span>
          <span className="text-[11px] text-muted-foreground">{label}</span>
        </div>
      </div>
      {data.length > 0 && (
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5">
          {data.slice(0, 5).map((item, index) => (
            <span key={item.name} className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="size-2 rounded-full" style={{ background: CHART_COLORS[index % CHART_COLORS.length] }} />
              {item.name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function BarList({ data = [], className }) {
  const max = Math.max(1, ...data.map((item) => Number(item.value) || 0));
  if (!data.length) return <p className="py-6 text-center text-sm text-muted-foreground">No data yet.</p>;

  return (
    <div className={cn("space-y-3", className)}>
      {data.map((item, index) => (
        <div key={item.name}>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="truncate text-muted-foreground">{item.name}</span>
            <span className="font-semibold">{formatNumber(item.value)}</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${((Number(item.value) || 0) / max) * 100}%`,
                background: CHART_COLORS[index % CHART_COLORS.length],
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
