import { useState } from "react";
import { Share2, Check, Link2, Send, Mail, MessageCircle, Linkedin, Twitter } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function ShareMenu({ url, title = "Check out this link", className }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const nativeShare = async () => {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url });
    } catch {
      // User cancelled — no action needed.
    }
  };

  const encoded = encodeURIComponent(url);
  const text = encodeURIComponent(title);
  const targets = [
    { label: "X / Twitter", icon: Twitter, href: `https://twitter.com/intent/tweet?url=${encoded}&text=${text}` },
    { label: "LinkedIn", icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
    { label: "WhatsApp", icon: MessageCircle, href: `https://wa.me/?text=${text}%20${encoded}` },
    { label: "Email", icon: Mail, href: `mailto:?subject=${text}&body=${encoded}` },
  ];

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border/70 bg-secondary/40 px-3 text-sm font-medium transition hover:border-primary/40"
      >
        <Share2 className="size-4" /> Share
      </button>

      {open && (
        <div className="surface absolute bottom-11 right-0 z-40 w-56 rounded-xl p-2 animate-scale-in">
          <button
            onClick={copy}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition hover:bg-accent"
          >
            {copied ? <Check className="size-4 text-success" /> : <Link2 className="size-4 text-muted-foreground" />}
            {copied ? "Copied!" : "Copy link"}
          </button>
          <button
            onClick={nativeShare}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition hover:bg-accent"
          >
            <Send className="size-4 text-muted-foreground" /> Share via device
          </button>
          <div className="my-1.5 border-t border-border/60" />
          {targets.map(({ label, icon: Icon, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition hover:bg-accent"
            >
              <Icon className="size-4 text-muted-foreground" /> {label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
