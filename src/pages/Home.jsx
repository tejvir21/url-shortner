import HeroSection from "../components/HeroSection";
import ShortenUrl from "../components/ShortenUrl";
import UrlHistory from "../components/UrlHistory";
import { BarChart3, Fingerprint, QrCode, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Fingerprint,
    title: "Custom aliases",
    text: "Replace random strings with memorable, on-brand short links your audience trusts.",
  },
  {
    icon: QrCode,
    title: "QR codes, your way",
    text: "Pick colors, size and error correction — then download a crisp PNG in one click.",
  },
  {
    icon: BarChart3,
    title: "Real click data",
    text: "See clicks over time, devices, referrers and top links without any setup.",
  },
  {
    icon: ShieldCheck,
    title: "Stay in control",
    text: "Set expiry dates, pause links and organize everything with tags.",
  },
];

export default function Home() {
  return (
    <div>
      <HeroSection />
      <div className="mx-auto -mt-8 w-full max-w-3xl px-4 sm:px-6">
        <ShortenUrl />
      </div>

      <section className="mx-auto max-w-6xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="surface card-hover rounded-2xl p-5">
              <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" />
              </span>
              <h3 className="mt-4 text-sm font-semibold">{title}</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <UrlHistory />
    </div>
  );
}
