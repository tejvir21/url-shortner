import { Link } from "react-router-dom";
import { ArrowUpRight, Github, Heart, Mail } from "lucide-react";
import Brand from "./Brand";

const groups = [
  {
    title: "Product",
    links: [
      { to: "/home", label: "Shorten a link" },
      { to: "/dashboard", label: "Dashboard" },
      { to: "/analytics", label: "Analytics" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About us" },
      { to: "/contact", label: "Contact" },
      { to: "/login", label: "Sign in" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border/60 bg-background/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <Brand />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Turn long, messy links into short, shareable ones — with analytics,
              custom aliases and QR codes built right in.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <Link
                to="/contact"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-border/70 text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                aria-label="Contact us"
              >
                <Mail className="size-4" />
              </Link>
              <a
                href="https://github.com/tejvir21"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-9 items-center justify-center rounded-lg border border-border/70 text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                aria-label="GitHub profile"
              >
                <Github className="size-4" />
              </a>
            </div>
          </div>

          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold">{group.title}</h3>
              <div className="mt-4 grid gap-2.5">
                {group.links.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3 opacity-0 transition group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} TinyWrap. Crafted with <Heart className="inline size-3 text-chart-3" /> by Tejvir Chauhan.</p>
          <p className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-success" /> All systems operational
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
