import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function startOfDay(date) {
  const value = new Date(date);
  value.setHours(0, 0, 0, 0);
  return value;
}

function sameDay(a, b) {
  return a && b
    && a.getFullYear() === b.getFullYear()
    && a.getMonth() === b.getMonth()
    && a.getDate() === b.getDate();
}

function formatDisplay(iso) {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })} · ${date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}`;
}

export default function DateTimePicker({ value, onChange, placeholder = "No expiry", className }) {
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const buttonRef = useRef(null);
  const popoverRef = useRef(null);

  const initial = useMemo(() => (value ? new Date(value) : null), [value]);
  const [viewYear, setViewYear] = useState(() => (initial || new Date()).getFullYear());
  const [viewMonth, setViewMonth] = useState(() => (initial || new Date()).getMonth());
  const [selected, setSelected] = useState(initial ? startOfDay(initial) : null);
  const [hour, setHour] = useState(initial ? String(initial.getHours()).padStart(2, "0") : "18");
  const [minute, setMinute] = useState(initial ? String(initial.getMinutes()).padStart(2, "0") : "00");

  const today = startOfDay(new Date());

  const place = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = 304;
    const height = 380;
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 12) top = Math.max(12, rect.top - height - 8);
    const left = Math.min(Math.max(12, rect.left), window.innerWidth - width - 12);
    setPosition({ top, left });
  };

  const toggle = () => {
    if (!open) {
      const base = initial || new Date();
      setViewYear(base.getFullYear());
      setViewMonth(base.getMonth());
      setSelected(initial ? startOfDay(initial) : null);
      setHour(initial ? String(initial.getHours()).padStart(2, "0") : "18");
      setMinute(initial ? String(initial.getMinutes()).padStart(2, "0") : "00");
      place();
    }
    setOpen((valueOpen) => !valueOpen);
  };

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      const insideButton = buttonRef.current?.contains(event.target);
      const insidePopover = popoverRef.current?.contains(event.target);
      if (!insideButton && !insidePopover) setOpen(false);
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const close = () => setOpen(false);
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);

  const shiftMonth = (delta) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
  };

  const days = useMemo(() => {
    const first = new Date(viewYear, viewMonth, 1);
    const leading = (first.getDay() + 6) % 7; // Monday-first offset
    const count = new Date(viewYear, viewMonth + 1, 0).getDate();
    return { leading, count };
  }, [viewYear, viewMonth]);

  const combined = useMemo(() => {
    if (!selected) return null;
    const date = new Date(selected);
    date.setHours(Number(hour) || 0, Number(minute) || 0, 0, 0);
    return date;
  }, [selected, hour, minute]);

  const isPast = combined ? combined.getTime() <= Date.now() : false;

  const apply = () => {
    if (!combined || isPast) return;
    onChange(combined.toISOString());
    setOpen(false);
  };

  const clear = () => {
    onChange(null);
    setOpen(false);
  };

  const goToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setSelected(startOfDay(now));
    setHour(String(now.getHours()).padStart(2, "0"));
    setMinute(String(now.getMinutes()).padStart(2, "0"));
  };

  return (
    <div className={cn("relative", className)}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggle}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "flex h-10 w-full items-center gap-2.5 rounded-lg border border-input bg-background/50 px-3.5 text-sm shadow-xs transition",
          "hover:border-primary/40 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-ring/25",
          open && "border-primary ring-2 ring-ring/25",
          !value && "text-muted-foreground/70"
        )}
      >
        <CalendarDays className="size-4 shrink-0 text-muted-foreground" />
        <span className="min-w-0 flex-1 truncate text-left">{value ? formatDisplay(value) : placeholder}</span>
        <ChevronDown className={cn("size-4 shrink-0 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      {open && createPortal(
        <div
          ref={popoverRef}
          role="dialog"
          aria-label="Pick date and time"
          className="surface fixed z-[120] w-[304px] rounded-2xl p-3.5 shadow-2xl animate-scale-in"
          style={{ top: position.top, left: position.left }}
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">{MONTHS[viewMonth]} {viewYear}</p>
            <div className="flex items-center gap-1">
              <button type="button" onClick={() => shiftMonth(-1)} className="rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground" aria-label="Previous month">
                <ChevronLeft className="size-4" />
              </button>
              <button type="button" onClick={() => shiftMonth(1)} className="rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground" aria-label="Next month">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="mt-3 grid grid-cols-7 gap-1 text-center">
            {WEEKDAYS.map((day) => (
              <span key={day} className="py-1 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">{day}</span>
            ))}
            {Array.from({ length: days.leading }).map((_, index) => (
              <span key={`blank-${index}`} />
            ))}
            {Array.from({ length: days.count }).map((_, index) => {
              const date = new Date(viewYear, viewMonth, index + 1);
              const isSelected = sameDay(date, selected);
              const isToday = sameDay(date, today);
              const disabled = date.getTime() < today.getTime();
              return (
                <button
                  key={index}
                  type="button"
                  disabled={disabled}
                  onClick={() => setSelected(date)}
                  className={cn(
                    "flex size-8 items-center justify-center rounded-lg text-sm transition",
                    disabled && "cursor-not-allowed opacity-25 hover:bg-transparent",
                    !disabled && "hover:bg-accent",
                    isSelected && "bg-primary font-semibold text-primary-foreground hover:bg-primary",
                    isToday && !isSelected && "ring-1 ring-primary/50"
                  )}
                >
                  {index + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center gap-2 border-t border-border/60 pt-3">
            <Select value={hour} onChange={(e) => setHour(e.target.value)} className="flex-1" aria-label="Hour">
              {Array.from({ length: 24 }).map((_, h) => (
                <option key={h} value={String(h).padStart(2, "0")}>{String(h).padStart(2, "0")}</option>
              ))}
            </Select>
            <span className="text-muted-foreground">:</span>
            <Select value={minute} onChange={(e) => setMinute(e.target.value)} className="flex-1" aria-label="Minute">
              {[0, 15, 30, 45].map((m) => (
                <option key={m} value={String(m).padStart(2, "0")}>{String(m).padStart(2, "0")}</option>
              ))}
            </Select>
          </div>

          {isPast && <p className="mt-2 text-xs font-medium text-warning">Pick a future date and time.</p>}

          <div className="mt-3 flex items-center justify-between gap-1.5">
            <Button type="button" variant="ghost" size="sm" onClick={clear}>Clear</Button>
            <div className="flex items-center gap-1.5">
              <Button type="button" variant="ghost" size="sm" onClick={goToday}>Today</Button>
              <Button type="button" variant="gradient" size="sm" onClick={apply} disabled={!combined || isPast}>
                Done
              </Button>
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
