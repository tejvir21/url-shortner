import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight, BarChart3, Check, ChevronRight, Copy, Fingerprint, Globe2,
  Link2, LockKeyhole, QrCode, Sparkles, Zap,
} from "lucide-react";
import { LineChart } from "@/components/Charts";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const features = [
  { icon: Fingerprint, title: "Custom aliases", text: "Turn a random slug into a branded link people remember and trust." },
  { icon: QrCode, title: "QR codes included", text: "Style, download and share scannable QR codes for any link instantly." },
  { icon: BarChart3, title: "Analytics that guide", text: "Track clicks, devices, referrers and trends without a separate tool." },
  { icon: Zap, title: "Built for speed", text: "Paste, shorten and share in seconds. No setup, no waiting." },
  { icon: LockKeyhole, title: "Always in control", text: "Set expiry dates, pause links and keep your library tidy with tags." },
  { icon: Globe2, title: "Share everywhere", text: "One-click sharing to your favorite apps, or copy the link directly." },
];

const steps = [
  { n: "01", title: "Paste your URL", text: "Drop in any long link, or add an alias, title and tags." },
  { n: "02", title: "Shorten & style", text: "Get a compact link and a customizable QR code in one click." },
  { n: "03", title: "Share & measure", text: "Share it anywhere, then watch the clicks roll in on your dashboard." },
];

const faqs = [
  {
    q: "Do I need an account to shorten a link?",
    a: "You can try shortening right away. An account lets you keep a permanent library, set custom aliases and view analytics over time.",
  },
  {
    q: "Can I use my own custom alias?",
    a: "Yes. Choose any available alias between 3 and 30 characters using letters, numbers, hyphens or underscores — we check availability as you type.",
  },
  {
    q: "How do the QR codes work?",
    a: "Every short link gets a QR code automatically. Pick a color preset, size and error-correction level, then download a high-quality PNG.",
  },
  {
    q: "What kind of analytics can I see?",
    a: "Total and unique clicks, a daily timeline, device and browser breakdowns, referrers, countries and a ranked list of your top links.",
  },
];

export default function Intro() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute inset-0 grid-bg" />
        <div className="pointer-events-none absolute -top-40 left-1/2 size-[38rem] -translate-x-1/2 rounded-full bg-chart-3/12 blur-[130px]" />
        <div className="pointer-events-none absolute right-0 top-32 size-80 rounded-full bg-chart-2/10 blur-[100px]" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-24">
          <motion.div {...fadeUp}>
            <Badge tone="info" dot className="mb-6">
              <Sparkles className="mr-1 size-3" /> Short links, big insights
            </Badge>
            <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Shorten links.
              <br />
              <span className="text-gradient">Amplify results.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              TinyWrap turns long, messy URLs into short, memorable links — with custom
              aliases, beautiful QR codes and the analytics to know what actually works.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/home">
                <Button variant="gradient" size="lg" className="px-6 text-base">
                  Start shortening <ArrowRight />
                </Button>
              </Link>
              <Link to="/analytics">
                <Button variant="outline" size="lg" className="px-6 text-base">
                  <BarChart3 /> Explore analytics
                </Button>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              {["No credit card needed", "QR codes built in", "Real-time click data"].map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="size-3.5 text-success" /> {item}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Product mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-lg"
          >
            <div className="surface animate-float-slow rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  <span className="size-2 rounded-full bg-chart-4" /> Link performance
                </span>
                <Badge tone="success" dot>Live</Badge>
              </div>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold">8,492</span>
                <span className="text-sm text-success">+18.4%</span>
              </div>
              <p className="text-xs text-muted-foreground">Total clicks this month</p>
              <div className="mt-4 rounded-xl border border-border/60 bg-background/40 p-3">
                <LineChart
                  data={Array.from({ length: 14 }, (_, i) => ({
                    date: new Date(Date.now() - (13 - i) * 86400000).toISOString().slice(5, 10),
                    clicks: [22, 34, 28, 51, 44, 67, 59, 82, 74, 96, 88, 110, 124, 142][i],
                  }))}
                  height={140}
                />
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/25 bg-primary/8 p-3">
                <Link2 className="size-4 shrink-0 text-primary" />
                <span className="truncate font-mono text-sm text-primary">tinywrap.co/summer-24</span>
                <Copy className="size-3.5 shrink-0 text-muted-foreground" />
              </div>
            </div>

            <div className="surface animate-float absolute -bottom-8 -left-4 hidden rounded-xl p-3 shadow-xl sm:block">
              <div className="flex items-center gap-3">
                <div className="grid size-14 grid-cols-5 gap-0.5 rounded-md bg-white p-1">
                  {Array.from({ length: 25 }, (_, i) => (
                    <span key={i} className={`rounded-[1px] ${i % 3 === 0 || i % 5 === 0 ? "bg-slate-900" : "bg-white"}`} />
                  ))}
                </div>
                <div>
                  <p className="text-xs font-semibold">QR code ready</p>
                  <p className="text-[11px] text-muted-foreground">Scannable in seconds</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Everything you need</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            More than just a short link
          </h2>
          <p className="mt-3 text-muted-foreground">
            A complete toolkit for anyone who shares links — built to be fast, clear and genuinely useful.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text }, index) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
              className="surface card-hover group rounded-2xl p-6"
            >
              <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-chart-2/15 text-primary transition group-hover:scale-110">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-border/50 bg-card/20">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Three steps. That is it.
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <div key={step.n} className="relative">
                {index < steps.length - 1 && (
                  <span className="absolute -right-3 top-8 hidden size-6 text-muted-foreground/40 md:block">
                    <ChevronRight className="size-6" />
                  </span>
                )}
                <div className="surface rounded-2xl p-6">
                  <span className="font-display text-4xl font-bold text-primary/30">{step.n}</span>
                  <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <h2 className="text-center font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Good questions, answered
        </h2>
        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details key={faq.q} className="surface group rounded-xl px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold">
                {faq.q}
                <ChevronRight className="size-4 shrink-0 text-muted-foreground transition group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/20 via-card to-chart-2/15 px-6 py-14 text-center">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
          <div className="relative">
            <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
              Ready to make your links work harder?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
              Start shortening in seconds — no setup, no clutter, just links that do more.
            </p>
            <Link to="/home" className="mt-7 inline-block">
              <Button variant="gradient" size="lg" className="px-7 text-base">
                Create your first link <ArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
