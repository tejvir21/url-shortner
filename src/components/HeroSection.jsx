import { Link } from "react-router-dom";
import { BarChart3, QrCode, Link2 } from "lucide-react";

const highlights = [
  { icon: Link2, label: "Custom aliases" },
  { icon: QrCode, label: "Styled QR codes" },
  { icon: BarChart3, label: "Click analytics" },
];

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/50">
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -top-28 left-1/2 size-80 -translate-x-1/2 rounded-full bg-chart-3/15 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-20">
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
          Your link workspace
        </span>
        <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Make every link <span className="text-gradient">count.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Shorten long URLs, brand them with custom aliases, generate QR codes and see
          exactly how your links perform — all in one place.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {highlights.map(({ icon: Icon, label }) => (
            <span
              key={label}
              className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-card/50 px-3 py-1.5 text-xs text-muted-foreground"
            >
              <Icon className="size-3.5 text-primary" /> {label}
            </span>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted-foreground">
          Want the full picture?{" "}
          <Link to="/dashboard" className="font-semibold text-primary hover:underline">Open your dashboard →</Link>
        </p>
      </div>
    </section>
  );
}
