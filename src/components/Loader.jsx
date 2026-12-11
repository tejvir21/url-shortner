import { cn } from "@/lib/utils";

export function Loader({ label = "Loading", className }) {
  return (
    <div className={cn("flex min-h-[40vh] flex-col items-center justify-center gap-4", className)}>
      <div className="relative size-12">
        <span className="absolute inset-0 rounded-full border-2 border-primary/15" />
        <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-chart-1 border-r-chart-3" />
        <span className="absolute inset-2 animate-pulse-glow rounded-full bg-gradient-to-br from-chart-1/30 to-chart-3/30 blur-sm" />
      </div>
      <p className="text-sm font-medium text-muted-foreground">{label}…</p>
    </div>
  );
}

export function PageLoader({ label = "Loading" }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="h-8 w-56 rounded-lg bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => <div key={i} className="h-28 rounded-2xl bg-muted" />)}
        </div>
        <div className="h-80 rounded-2xl bg-muted" />
      </div>
      <Loader label={label} className="-mt-24" />
    </div>
  );
}
