import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search, Plus, Download, Upload, Trash2, Link2, MousePointerClick,
  Eye, CircleCheck, X, SlidersHorizontal,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Modal } from "@/components/ui/modal";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/StatCard";
import LinkTable from "@/components/LinkTable";
import QRModal from "@/components/QRModal";
import EditLinkModal from "@/components/EditLinkModal";
import { LineChart, BarList } from "@/components/Charts";
import { Loader, PageLoader } from "@/components/Loader";
import { decryptData } from "@/components/helpers/secure";
import {
  bulkDelete, bulkShorten, deleteLink, exportLinks, fetchLinks, fetchOverview,
} from "@/lib/api";

const PAGE_SIZE = 8;

export default function Dashboard() {
  const navigate = useNavigate();
  const [links, setLinks] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1 });
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("newest");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(new Set());
  const [qrLink, setQrLink] = useState(null);
  const [editLink, setEditLink] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [bulkConfirm, setBulkConfirm] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef(null);

  const user = useMemo(() => {
    try { return decryptData(localStorage.getItem("user")); } catch { return null; }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => { setPage(1); }, [status, sort]);

  const loadLinks = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchLinks({ search: debouncedSearch, status, sort, page, limit: PAGE_SIZE });
      setLinks(data.links || []);
      setMeta({ total: data.total || 0, page: data.page || 1, pages: data.pages || 1 });
      setSelected(new Set());
    } catch (error) {
      if (error?.response?.status === 401) {
        setLoading(false);
        navigate("/login", { replace: true });
        return;
      }
      toast.error("Could not load your links");
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, status, sort, page, navigate]);

  const loadOverview = useCallback(async () => {
    try {
      setOverview(await fetchOverview());
    } catch {
      // Overview is optional — the rest of the dashboard still works.
    }
  }, []);

  useEffect(() => { loadLinks(); }, [loadLinks]);
  useEffect(() => { loadOverview(); }, [loadOverview]);

  const refresh = () => { loadLinks(); loadOverview(); };

  const toggleOne = (id) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const toggleAll = (checked) => {
    setSelected(checked ? new Set(links.map((link) => link.shortId)) : new Set());
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await deleteLink(deleteTarget.shortId);
      toast.success("Link deleted");
      setDeleteTarget(null);
      refresh();
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not delete link");
    } finally {
      setBusy(false);
    }
  };

  const confirmBulkDelete = async () => {
    setBusy(true);
    try {
      const result = await bulkDelete([...selected]);
      toast.success(`${result.deleted || 0} links deleted`);
      setBulkConfirm(false);
      refresh();
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not delete links");
    } finally {
      setBusy(false);
    }
  };

  const doExport = async () => {
    try {
      const data = await exportLinks();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
      const anchor = document.createElement("a");
      anchor.href = URL.createObjectURL(blob);
      anchor.download = `tinywrap-links-${new Date().toISOString().slice(0, 10)}.json`;
      anchor.click();
      URL.revokeObjectURL(anchor.href);
      toast.success("Links exported");
    } catch {
      toast.error("Could not export links");
    }
  };

  const doImport = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      let urls;
      try {
        const parsed = JSON.parse(text);
        urls = (Array.isArray(parsed) ? parsed : parsed.links || [])
          .map((item) => (typeof item === "string" ? item : item.redirectURL || item.originalUrl))
          .filter(Boolean);
      } catch {
        urls = text.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
      }
      if (!urls.length) throw new Error("No URLs found");
      const result = await bulkShorten(urls.slice(0, 50));
      toast.success(`Imported ${result.created || 0} links`);
      refresh();
    } catch (error) {
      toast.error(error?.response?.data?.msg || error.message || "Could not import links");
    } finally {
      event.target.value = "";
    }
  };

  const stats = overview?.stats || {};
  const hasFilters = Boolean(search || status !== "all" || sort !== "newest");

  if (loading && !links.length && !overview) return <PageLoader label="Preparing your dashboard" />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">Link manager</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Dashboard</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            All your links, their performance and everything you need to manage them.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input ref={fileRef} type="file" accept=".json,.txt,text/plain,application/json" onChange={doImport} className="hidden" />
          <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
            <Upload /> Import
          </Button>
          <Button variant="outline" size="sm" onClick={doExport}>
            <Download /> Export
          </Button>
          <Link to="/home">
            <Button variant="gradient" size="sm"><Plus /> New link</Button>
          </Link>
        </div>
      </div>

      {/* Profile + stats */}
      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_3fr]">
        <div className="surface flex flex-col justify-between rounded-2xl p-5">
          <div className="flex items-center gap-3">
            <span className="flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-chart-1 to-chart-3 text-lg font-bold text-white">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </span>
            <div className="min-w-0">
              <p className="truncate font-semibold">{user?.name || "Guest"}</p>
              <p className="truncate text-xs text-muted-foreground">@{user?.username || "—"}</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-1.5">
            <Badge tone="success" dot>Active account</Badge>
            <Badge tone="secondary">{stats.totalLinks || 0} links</Badge>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Link2} label="Total links" value={stats.totalLinks || 0} hint="In your library" accent="chart-1" />
          <StatCard icon={MousePointerClick} label="Total clicks" value={stats.totalClicks || 0} trend={stats.clickTrend} hint="vs. last week" accent="chart-2" />
          <StatCard icon={Eye} label="Unique visitors" value={stats.uniqueVisitors || 0} hint="Across all links" accent="chart-3" />
          <StatCard icon={CircleCheck} label="Active links" value={stats.activeLinks || 0} hint={`${stats.expiredLinks || 0} expired · ${stats.disabledLinks || 0} paused`} accent="chart-4" />
        </div>
      </div>

      {/* Insights row */}
      {overview && (
        <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
          <div className="surface rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Clicks over time</h2>
              <Badge tone="secondary">Last 14 days</Badge>
            </div>
            <LineChart data={overview.timeline || []} height={170} className="mt-4" />
          </div>
          <div className="surface rounded-2xl p-5">
            <h2 className="text-sm font-semibold">Top links</h2>
            {overview.topLinks?.length ? (
              <div className="mt-4">
                <BarList data={overview.topLinks.map((link) => ({
                  name: link.title || link.shortId,
                  value: link.totalClicks,
                }))} />
              </div>
            ) : (
              <p className="mt-6 text-sm text-muted-foreground">No clicks recorded yet.</p>
            )}
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="surface mt-6 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[220px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title, URL, alias or tag…"
              className="pl-9 pr-9"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>
          <Select value={status} onChange={(e) => setStatus(e.target.value)} className="w-36">
            <option value="all">All statuses</option>
            <option value="active">Active</option>
            <option value="expired">Expired</option>
            <option value="disabled">Paused</option>
          </Select>
          <Select value={sort} onChange={(e) => setSort(e.target.value)} className="w-40">
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="clicks">Most clicked</option>
            <option value="title">By title</option>
          </Select>
          {hasFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { setSearch(""); setStatus("all"); setSort("newest"); }}
            >
              <SlidersHorizontal className="size-4" /> Reset
            </Button>
          )}
        </div>

        {selected.size > 0 && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/25 bg-destructive/8 px-3 py-2">
            <span className="text-sm font-medium text-destructive">{selected.size} link{selected.size > 1 ? "s" : ""} selected</span>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" onClick={() => setSelected(new Set())}>Clear</Button>
              <Button variant="destructive" size="sm" onClick={() => setBulkConfirm(true)}>
                <Trash2 /> Delete selected
              </Button>
            </div>
          </div>
        )}

        <div className="mt-3">
          {loading && links.length === 0 ? (
            <Loader label="Loading links" />
          ) : (
            <LinkTable
              links={links}
              selectable
              selected={selected}
              onToggle={toggleOne}
              onToggleAll={toggleAll}
              onQR={setQrLink}
              onEdit={setEditLink}
              onDelete={setDeleteTarget}
              onAnalytics={(link) => navigate(`/analytics?link=${link.shortId}`)}
            />
          )}
        </div>

        {/* Pagination */}
        {meta.pages > 1 && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-4">
            <p className="text-xs text-muted-foreground">
              Showing page {meta.page} of {meta.pages} · {meta.total} links
            </p>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" disabled={meta.page <= 1} onClick={() => setPage((p) => p - 1)}>
                Previous
              </Button>
              <span className="px-2 text-sm font-medium">{meta.page}</span>
              <Button variant="outline" size="sm" disabled={meta.page >= meta.pages} onClick={() => setPage((p) => p + 1)}>
                Next
              </Button>
            </div>
          </div>
        )}
      </div>

      <QRModal link={qrLink} open={Boolean(qrLink)} onClose={() => setQrLink(null)} />
      <EditLinkModal link={editLink} open={Boolean(editLink)} onClose={() => setEditLink(null)} onSaved={refresh} />

      <Modal open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete this link?" size="sm">
        <p className="text-sm text-muted-foreground">
          <span className="font-mono text-foreground">{deleteTarget?.shortId}</span> will stop working immediately. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="destructive" onClick={confirmDelete} disabled={busy}>
            {busy ? "Deleting…" : "Delete link"}
          </Button>
        </div>
      </Modal>

      <Modal open={bulkConfirm} onClose={() => setBulkConfirm(false)} title={`Delete ${selected.size} links?`} size="sm">
        <p className="text-sm text-muted-foreground">All selected short links will stop working. This cannot be undone.</p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setBulkConfirm(false)}>Cancel</Button>
          <Button variant="destructive" onClick={confirmBulkDelete} disabled={busy}>
            {busy ? "Deleting…" : "Delete all"}
          </Button>
        </div>
      </Modal>
    </div>
  );
}
