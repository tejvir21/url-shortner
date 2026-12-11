import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ExternalLink, Copy, QrCode, BarChart3, Pencil, Trash2, Link2, Inbox,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { formatDate, formatNumber, getDomain, statusTone, truncate } from "@/lib/format";

export default function LinkTable({
  links = [],
  selectable = false,
  selected = new Set(),
  onToggle,
  onToggleAll,
  onDelete,
  onEdit,
  onQR,
  onAnalytics,
  className,
}) {
  const copy = async (url) => {
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Short link copied");
    } catch {
      toast.error("Could not copy the link");
    }
  };

  const allSelected = links.length > 0 && links.every((link) => selected.has(link.shortId));

  return (
    <div className={cn("overflow-x-auto", className)}>
      <Table className="min-w-[860px]">
        <TableHeader>
          <TableRow className="border-border/60 hover:bg-transparent">
            {selectable && (
              <TableHead className="w-10 pl-4">
                <input
                  type="checkbox"
                  aria-label="Select all links"
                  checked={allSelected}
                  onChange={(e) => onToggleAll?.(e.target.checked)}
                  className="size-4 cursor-pointer accent-[var(--primary)]"
                />
              </TableHead>
            )}
            <TableHead className="pl-4">Destination</TableHead>
            <TableHead>Short link</TableHead>
            <TableHead className="text-right">Clicks</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead className="pr-4 text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {links.length === 0 && (
            <TableRow className="hover:bg-transparent">
              <TableCell colSpan={selectable ? 7 : 6} className="py-16 text-center">
                <Inbox className="mx-auto size-9 text-muted-foreground/40" />
                <p className="mt-3 text-sm font-medium">No links here yet</p>
                <p className="mt-1 text-xs text-muted-foreground">Shorten a URL to see it appear in this list.</p>
              </TableCell>
            </TableRow>
          )}

          {links.map((link) => (
            <TableRow
              key={link.shortId}
              data-state={selected.has(link.shortId) ? "selected" : undefined}
              className={cn("group border-border/50", selected.has(link.shortId) && "bg-primary/5")}
            >
              {selectable && (
                <TableCell className="pl-4">
                  <input
                    type="checkbox"
                    aria-label={`Select ${link.shortId}`}
                    checked={selected.has(link.shortId)}
                    onChange={() => onToggle?.(link.shortId)}
                    className="size-4 cursor-pointer accent-[var(--primary)]"
                  />
                </TableCell>
              )}
              <TableCell className="max-w-[280px] pl-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Link2 className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <a
                      href={link.redirectURL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm font-medium hover:text-primary"
                    >
                      <span className="truncate">{link.title || getDomain(link.redirectURL)}</span>
                      <ExternalLink className="size-3 shrink-0 opacity-50" />
                    </a>
                    <p className="truncate text-xs text-muted-foreground">{truncate(link.redirectURL, 52)}</p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <button
                  onClick={() => copy(link.shortUrl)}
                  className="group/link inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-primary transition hover:bg-primary/10"
                >
                  <span className="truncate">{link.shortId}</span>
                  <Copy className="size-3 opacity-0 transition group-hover/link:opacity-100" />
                </button>
                {link.isCustom && <Badge tone="info" className="ml-1.5">custom</Badge>}
              </TableCell>
              <TableCell className="text-right font-semibold tabular-nums">
                {formatNumber(link.totalClicks)}
              </TableCell>
              <TableCell>
                <Badge tone={statusTone(link.status)} dot className="capitalize">{link.status}</Badge>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground">{formatDate(link.createdAt)}</TableCell>
              <TableCell className="pr-4">
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" className="size-8" title="Analytics" onClick={() => onAnalytics?.(link)}>
                    <BarChart3 className="size-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-8" title="QR code" onClick={() => onQR?.(link)}>
                    <QrCode className="size-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="size-8" title="Edit link" onClick={() => onEdit?.(link)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    title="Delete link"
                    onClick={() => onDelete?.(link)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
