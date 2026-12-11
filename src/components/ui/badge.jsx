import { cn } from "@/lib/utils";

const tones = {
  default: "bg-primary/15 text-primary border-primary/25",
  secondary: "bg-secondary text-secondary-foreground border-border",
  success: "bg-success/12 text-success border-success/25",
  warning: "bg-warning/12 text-warning border-warning/25",
  destructive: "bg-destructive/12 text-destructive border-destructive/25",
  info: "bg-info/12 text-info border-info/25",
  outline: "bg-transparent text-muted-foreground border-border",
};

export function Badge({ className, tone = "default", dot = false, children, ...props }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
        tones[tone] || tones.default,
        className
      )}
      {...props}
    >
      {dot && <span className="size-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}
