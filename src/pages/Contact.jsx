import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Send, Github, Globe2, ArrowUpRight, ArrowRight, Clock3, Link2, ListChecks,
} from "lucide-react";
import { Button } from "@/components/ui/button";

// No public email address: messages go through the portfolio contact form,
// so the inbox stays private while visitors can still reach out.
const portfolioUrl = (import.meta.env.VITE_PORTFOLIO_URL || "https://tejvir-portfolio.vercel.app/").replace(/\/?$/, "/");

const channels = [
  {
    icon: Send,
    title: "Send a message",
    handle: "Portfolio contact form",
    text: "Best for account questions and anything private — your message reaches my inbox directly, and no email address is ever displayed.",
    href: `${portfolioUrl}#contact`,
    accent: "chart-1",
  },
  {
    icon: Github,
    title: "GitHub",
    handle: "@tejvir21",
    text: "Report bugs, request features or browse the source code.",
    href: "https://github.com/tejvir21",
    accent: "chart-3",
  },
  {
    icon: Globe2,
    title: "Portfolio",
    handle: "tejvir-portfolio.vercel.app",
    text: "See who built TinyWrap and what else is in the workshop.",
    href: "https://tejvir-portfolio.vercel.app/",
    accent: "chart-2",
  },
];

const repos = [
  { label: "Frontend repo", href: "https://github.com/tejvir21/url-shortner" },
  { label: "Backend repo", href: "https://github.com/tejvir21/url-shortener-server" },
];

const tips = [
  {
    icon: Link2,
    title: "Include the short ID",
    text: "Mention the alias (e.g. summer-24) so we can find the exact link instantly.",
  },
  {
    icon: ListChecks,
    title: "Steps to reproduce",
    text: "For bugs, list the steps, your browser and what you expected to happen.",
  },
  {
    icon: Clock3,
    title: "We reply fast",
    text: "We usually respond to form messages and GitHub issues within 24 hours.",
  },
];

export default function Contact() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Contact us
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          We would love to hear from you
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Questions, feedback or a bug report? Pick whichever channel suits you —
          the form for anything personal, GitHub for issues and ideas.
        </p>
      </motion.div>

      {/* Channel cards */}
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {channels.map(({ icon: Icon, title, handle, text, href, accent }, index) => (
          <motion.a
            key={title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
            className="surface card-hover group relative overflow-hidden rounded-2xl p-6"
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 size-32 rounded-full opacity-15 blur-3xl transition group-hover:opacity-25"
              style={{ background: `var(--${accent})` }}
            />
            <div className="relative flex items-start justify-between gap-3">
              <span
                className="flex size-11 items-center justify-center rounded-xl border"
                style={{
                  color: `var(--${accent})`,
                  borderColor: `color-mix(in oklch, var(--${accent}) 25%, transparent)`,
                  background: `color-mix(in oklch, var(--${accent}) 12%, transparent)`,
                }}
              >
                <Icon className="size-5" />
              </span>
              <ArrowUpRight className="size-4 text-muted-foreground transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </div>
            <h2 className="relative mt-5 font-display text-lg font-semibold">{title}</h2>
            <p className="relative mt-1 truncate font-mono text-sm text-primary">{handle}</p>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </motion.a>
        ))}
      </div>

      {/* GitHub repos */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="surface mt-4 flex flex-col items-start justify-between gap-4 rounded-2xl p-6 sm:flex-row sm:items-center"
      >
        <div className="flex items-center gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Github className="size-5" />
          </span>
          <div>
            <p className="font-semibold">TinyWrap is open source</p>
            <p className="text-sm text-muted-foreground">
              Star the repos, open issues or send a pull request — contributions are welcome.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {repos.map((repo) => (
            <a
              key={repo.href}
              href={repo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/40 px-3 py-2 text-sm font-medium transition hover:border-primary/40 hover:text-primary"
            >
              {repo.label} <ArrowUpRight className="size-3.5" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Tips */}
      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        {tips.map(({ icon: Icon, title, text }, index) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.07 }}
            className="rounded-2xl border border-border/60 bg-card/40 p-5"
          >
            <span className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Icon className="size-4" />
            </span>
            <h3 className="mt-3 text-sm font-semibold">{title}</h3>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{text}</p>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative mt-10 overflow-hidden rounded-3xl border border-primary/25 bg-gradient-to-br from-primary/20 via-card to-chart-2/15 px-6 py-12 text-center"
      >
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
        <div className="relative">
          <h2 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
            Prefer to try the product first?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-muted-foreground">
            Create a free account and shorten your first link in under a minute —
            analytics and QR codes included.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link to="/signup">
              <Button variant="gradient">
                Create your free account <ArrowRight />
              </Button>
            </Link>
            <Link to="/home">
              <Button variant="outline">Open the workspace</Button>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
