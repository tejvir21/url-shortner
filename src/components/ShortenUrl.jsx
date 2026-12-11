import { useEffect, useState } from "react";
import {
  Link2, Wand2, Loader2, ChevronDown, Copy, Check, ExternalLink, Sparkles,
  ListPlus, ClipboardPaste, AlertCircle, Clock3, Trash2, QrCode, Download,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import DateTimePicker from "@/components/ui/datetime-picker";
import QRCodePanel from "./QRCodePanel";
import ShareMenu from "./ShareMenu";
import { bulkShorten, checkAlias, shortenUrl } from "@/lib/api";
import { isValidUrl, normalizeInputUrl, truncate } from "@/lib/format";
import { cn } from "@/lib/utils";

const HISTORY_KEY = "tinywrap:copied";

function readHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function pushHistory(url) {
  const next = [{ url, at: new Date().toISOString() }, ...readHistory().filter((item) => item.url !== url)].slice(0, 6);
  localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
  return next;
}

export default function ShortenUrl() {
  const [tab, setTab] = useState("single");
  const [url, setUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [aliasState, setAliasState] = useState("idle");
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [expiry, setExpiry] = useState(null);
  const [advanced, setAdvanced] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [busy, setBusy] = useState(false);
  const [bulkText, setBulkText] = useState("");
  const [bulkResults, setBulkResults] = useState([]);
  const [history, setHistory] = useState(readHistory);

  const typedUrl = url.trim();
  const valid = typedUrl.length > 0 && isValidUrl(typedUrl);

  useEffect(() => {
    if (alias.trim().length < 3) {
      setAliasState("idle");
      return undefined;
    }
    setAliasState("checking");
    const timer = setTimeout(async () => {
      try {
        const data = await checkAlias(alias.trim());
        setAliasState(data.available ? "available" : "taken");
      } catch (error) {
        setAliasState(error?.response?.status === 400 ? "invalid" : "idle");
      }
    }, 400);
    return () => clearTimeout(timer);
  }, [alias]);

  const paste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text.trim());
        toast.info("Pasted from clipboard");
      }
    } catch {
      toast.error("Clipboard access is blocked by your browser");
    }
  };

  const submit = async (e) => {
    e?.preventDefault();
    if (!valid) {
      toast.warning("Enter a valid URL, including http:// or https://");
      return;
    }
    if (aliasState === "taken") {
      toast.warning("That alias is already taken");
      return;
    }
    if (aliasState === "invalid") {
      toast.warning("Alias must be 3–30 characters (letters, numbers, - or _) and not a reserved word");
      return;
    }
    setBusy(true);
    try {
      const data = await shortenUrl({
        originalUrl: normalizeInputUrl(typedUrl),
        alias: alias.trim() || undefined,
        title: title.trim() || undefined,
        tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        expiresAt: expiry || undefined,
      });
      setResult(data.link);
      setShowQR(false);
      setCopied(false);
      toast.success(data.reused ? "You already shortened this link" : "Short link created!");
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not shorten this URL");
    } finally {
      setBusy(false);
    }
  };

  const copyResult = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.shortUrl);
      setCopied(true);
      setHistory(pushHistory(result.shortUrl));
      toast.success("Short link copied");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const submitBulk = async () => {
    const lines = bulkText.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    if (!lines.length) {
      toast.warning("Add at least one URL");
      return;
    }
    setBusy(true);
    try {
      const data = await bulkShorten(lines);
      setBulkResults(data.links || []);
      toast.success(`${data.created || 0} links created${data.failed?.length ? `, ${data.failed.length} failed` : ""}`);
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Bulk shortening failed");
    } finally {
      setBusy(false);
    }
  };

  const downloadBulkCsv = () => {
    const rows = [["Original URL", "Short URL"].join(","), ...bulkResults.map((link) =>
      `"${link.redirectURL.replace(/"/g, '""')}","${link.shortUrl}"`)];
    const blob = new Blob([rows.join("\n")], { type: "text/csv" });
    const anchor = document.createElement("a");
    anchor.href = URL.createObjectURL(blob);
    anchor.download = "tinywrap-links.csv";
    anchor.click();
    URL.revokeObjectURL(anchor.href);
  };

  return (
    <div className="surface mx-auto w-full max-w-3xl overflow-hidden rounded-2xl">
      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-border/60 px-4 pt-4 sm:px-6">
        <button
          onClick={() => setTab("single")}
          className={cn(
            "relative flex items-center gap-2 px-3 pb-3 text-sm font-medium transition",
            tab === "single" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Sparkles className="size-4" /> Shorten a URL
          {tab === "single" && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" />}
        </button>
        <button
          onClick={() => setTab("bulk")}
          className={cn(
            "relative flex items-center gap-2 px-3 pb-3 text-sm font-medium transition",
            tab === "bulk" ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <ListPlus className="size-4" /> Bulk shorten
          {tab === "bulk" && <span className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-primary" />}
        </button>
      </div>

      <div className="p-4 sm:p-6">
        {tab === "single" ? (
          <form onSubmit={submit} className="space-y-4">
            <div className="relative">
              <Link2 className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Paste a long URL here…"
                className="h-13 border-border/70 bg-background/70 pl-12 pr-28 text-base shadow-lg shadow-black/5"
                aria-label="URL to shorten"
              />
              <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1.5">
                {typedUrl && (
                  <span className="hidden sm:inline">
                    {valid ? (
                      <Badge tone="success"><Check className="size-3" /> Valid</Badge>
                    ) : (
                      <Badge tone="destructive"><AlertCircle className="size-3" /> Invalid</Badge>
                    )}
                  </span>
                )}
                <Button type="button" variant="ghost" size="icon" className="size-8" title="Paste from clipboard" onClick={paste}>
                  <ClipboardPaste className="size-4" />
                </Button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAdvanced((value) => !value)}
              className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
            >
              <ChevronDown className={cn("size-3.5 transition-transform", advanced && "rotate-180")} />
              Options: custom alias, title, tags & expiry
            </button>

            {advanced && (
              <div className="grid gap-3 rounded-xl border border-border/60 bg-secondary/20 p-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-medium">Custom alias</span>
                  <div className="relative">
                    <Input
                      value={alias}
                      onChange={(e) => setAlias(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ""))}
                      placeholder="my-link"
                      className="pr-20 font-mono text-sm"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2">
                      {aliasState === "available" && <Badge tone="success">Free</Badge>}
                      {aliasState === "taken" && <Badge tone="destructive">Taken</Badge>}
                      {aliasState === "invalid" && <Badge tone="destructive">Invalid</Badge>}
                      {aliasState === "checking" && <Loader2 className="size-3.5 animate-spin text-muted-foreground" />}
                    </span>
                  </div>
                </label>
                <label className="space-y-1.5">
                  <span className="text-xs font-medium">Display title</span>
                  <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Summer campaign" className="text-sm" />
                </label>
                <label className="space-y-1.5">
                  <span className="text-xs font-medium">Tags <span className="text-muted-foreground">(comma separated)</span></span>
                  <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="social, marketing" className="text-sm" />
                </label>
                <div className="space-y-1.5">
                  <span className="block text-xs font-medium">Expires at</span>
                  <DateTimePicker value={expiry} onChange={setExpiry} placeholder="No expiry" />
                </div>
              </div>
            )}

            <Button type="submit" variant="gradient" size="lg" className="w-full text-base" disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <Wand2 />}
              {busy ? "Creating your link…" : "Shorten URL"}
            </Button>

            {history.length > 0 && (
              <div className="border-t border-border/50 pt-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                    <Clock3 className="size-3.5" /> Recently copied
                  </span>
                  <button
                    type="button"
                    onClick={() => { localStorage.removeItem(HISTORY_KEY); setHistory([]); }}
                    className="flex items-center gap-1 text-xs text-muted-foreground transition hover:text-destructive"
                  >
                    <Trash2 className="size-3" /> Clear
                  </button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {history.map((item) => (
                    <button
                      key={item.url}
                      type="button"
                      onClick={async () => {
                        try { await navigator.clipboard.writeText(item.url); toast.success("Copied again"); }
                        catch { toast.error("Could not copy"); }
                      }}
                      className="rounded-md border border-border/60 bg-secondary/30 px-2 py-1 font-mono text-[11px] text-muted-foreground transition hover:border-primary/40 hover:text-foreground"
                    >
                      {truncate(item.url.replace(/^https?:\/\//, ""), 30)}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </form>
        ) : (
          <div className="space-y-4">
            <textarea
              value={bulkText}
              onChange={(e) => setBulkText(e.target.value)}
              rows={6}
              placeholder={"https://example.com/very/long/path\nhttps://another-site.com/article\n…one URL per line"}
              className="w-full resize-y rounded-xl border border-input bg-background/60 p-3.5 font-mono text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-ring/20"
            />
            <p className="text-xs text-muted-foreground">Up to 50 URLs at a time. Custom aliases are skipped in bulk mode.</p>
            <Button onClick={submitBulk} variant="gradient" className="w-full" disabled={busy}>
              {busy ? <Loader2 className="animate-spin" /> : <Wand2 />}
              {busy ? "Shortening…" : "Shorten all URLs"}
            </Button>

            {bulkResults.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold">{bulkResults.length} links created</p>
                  <Button size="sm" variant="outline" onClick={downloadBulkCsv}>
                    <Download /> Export CSV
                  </Button>
                </div>
                <div className="max-h-56 space-y-1.5 overflow-y-auto pr-1">
                  {bulkResults.map((link) => (
                    <div key={link.shortId} className="flex items-center justify-between gap-2 rounded-lg border border-border/60 bg-secondary/20 px-3 py-2">
                      <span className="truncate text-xs text-muted-foreground">{truncate(link.redirectURL, 48)}</span>
                      <button
                        onClick={async () => {
                          await navigator.clipboard.writeText(link.shortUrl);
                          setHistory(pushHistory(link.shortUrl));
                          toast.success("Copied");
                        }}
                        className="inline-flex shrink-0 items-center gap-1 font-mono text-xs text-primary hover:underline"
                      >
                        {link.shortId} <Copy className="size-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {result && tab === "single" && (
          <div className="mt-5 animate-fade-up rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-transparent to-chart-2/10 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Your short link is ready</p>
              <Badge tone="success" dot>Live</Badge>
            </div>
            <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-border/70 bg-background/70 px-3 py-2.5">
                <a href={result.shortUrl} target="_blank" rel="noopener noreferrer" className="truncate font-mono text-sm text-foreground hover:text-primary">
                  {result.shortUrl}
                </a>
                <ExternalLink className="size-3.5 shrink-0 text-muted-foreground" />
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={copyResult} size="lg" className="flex-1 sm:flex-none">
                  {copied ? <Check className="text-success" /> : <Copy />}
                  {copied ? "Copied" : "Copy"}
                </Button>
                <ShareMenu url={result.shortUrl} title={result.title || "A link from TinyWrap"} />
              </div>
            </div>
            <button
              onClick={() => setShowQR((value) => !value)}
              className="mt-3 flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition hover:text-foreground"
            >
              <QrCode className="size-3.5" />
              {showQR ? "Hide QR code" : "Show & customize QR code"}
              <ChevronDown className={cn("size-3.5 transition-transform", showQR && "rotate-180")} />
            </button>
            {showQR && (
              <div className="mt-4 border-t border-border/50 pt-4">
                <QRCodePanel value={result.shortUrl} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
