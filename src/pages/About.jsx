import { motion } from "framer-motion";
import { Sparkles, Link2, QrCode, BarChart3, ShieldCheck, Globe2 } from "lucide-react";

const features = [
  { icon: Link2, text: "Short, branded links with custom aliases for a memorable, shareable URL." },
  { icon: QrCode, text: "High-quality QR codes you can style, download and share anywhere." },
  { icon: BarChart3, text: "Click analytics: timeline, devices, referrers, locations and top links." },
  { icon: ShieldCheck, text: "Expiry dates, pause controls and per-link deletion for full control." },
  { icon: Globe2, text: "Share via X, LinkedIn, WhatsApp, email or your device with one click." },
  { icon: Sparkles, text: "Bulk shortening and JSON/CSV import/export for teams and migrations." },
];

export default function About() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          About us
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          TinyWrap in a few words
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          TinyWrap is a modern URL shortener that goes beyond random slugs. It lets you create
          compact, branded short links — with custom aliases, expiry dates and tags — generate
          beautiful QR codes, and understand every click with built-in analytics.
        </p>
      </motion.div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map(({ icon: Icon, text }, index) => (
          <motion.div
            key={text}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="surface card-hover rounded-2xl p-6"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-5" />
            </span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </motion.div>
        ))}
      </div>

      <div className="mt-16 grid gap-6 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/15 via-card to-chart-2/10 p-8 sm:grid-cols-2 sm:p-10">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight">Why teams choose TinyWrap</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            URL shorteners are only useful when the data is there. TinyWrap pairs sharing
            shortcuts with real performance signals — total clicks, unique visitors, daily
            timelines and per-link breakdowns — so you can make decisions instead of guesses.
          </p>
        </div>
        <div className="space-y-4">
          {[
            "Deduplicated shortening — the same URL never gets two short links",
            "Click events recorded per redirect with device, browser and referrer",
            "Admins can see every link; regular users only their own",
            "Export or import your link list as JSON or CSV",
          ].map((item) => (
            <div key={item} className="flex items-start gap-3 text-sm">
              <span className="mt-1 size-2 shrink-0 rounded-full bg-gradient-to-r from-chart-1 to-chart-2" />
              {item}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
