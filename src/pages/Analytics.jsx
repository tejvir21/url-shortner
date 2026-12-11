import { useCallback, useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
  BarChart3, MousePointerClick, Users, Activity, RefreshCw, Search,
  Globe2, MonitorSmartphone, ArrowUpRight, Inbox,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import StatCard from "@/components/StatCard";
import { LineChart, DonutChart, BarList } from "@/components/Charts";
import { Loader } from "@/components/Loader";
import { fetchAnalytics, fetchLinks, fetchOverview } from "@/lib/api";
import { formatDateTime, formatNumber, statusTone } from "@/lib/format";

function Section({ title, subtitle, children, className }) {
  return (
    <div className={`surface rounded-2xl p-5 ${className || ""}`}>
      <div className="mb-1 flex items-center justify-between gap-2">
        <h2 className="text-sm font-semibold">{title}</h2>
      </div>
      {subtitle && <p className="mb-4 text-xs text-muted-foreground">{subtitle}</p>}
      {children}
    </div>
  );
}

export default function Analytics() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("link") || "";
  const [links, setLinks] = useState([]);
  const [data, setData] = useState(null);
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("");

  const loadLinks = useCallback(async () => {
    try {
      const result = await fetchLinks({ limit: 100, sort: "newest" });
      setLinks(result.links || []);
    } catch (error) {
      // Session expired — same behaviour as the Dashboard: back to sign-in.
      if (error?.response?.status === 401) navigate("/login", { replace: true });
    }
  }, [navigate]);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      if (selectedId) setData(await fetchAnalytics(selectedId));
      else setOverview(await fetchOverview());
    } catch (error) {
      if (error?.response?.status === 401) {
        navigate("/login", { replace: true });
        return;
      }
      toast.error("Could not load analytics");
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [selectedId, navigate]);

  useEffect(() => { loadLinks(); }, [loadLinks]);
  useEffect(() => { loadData(); }, [loadData]);

  const choose = (id) => {
    setData(null);
    setSearchParams(id ? { link: id } : {});
  };

  const options = links.filter((link) =>
    `${link.title} ${link.shortId} ${link.redirectURL}`.toLowerCase().includes(filter.toLowerCase())
  );

  const current = data?.link;
  const timeline = data?.timeline || overview?.timeline || [];
  const devices = data?.devices || overview?.devices || [];
  const referrers = data?.referrers || overview?.referrers || [];
  const stats = data
    ? {
        totalClicks: data.totalClicks,
        uniqueVisitors: data.uniqueVisitors,
        activeLinks: current?.totalClicks ? Math.round(data.totalClicks / Math.max(1, data.uniqueVisitors)) : 0,
        totalLinks: 1,
      }
    : overview?.stats || {};

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <Activity className="size-3.5" /> Insights
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">Analytics</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Understand how your links perform — clicks, devices, referrers and visitors.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={() => { loadData(); loadLinks(); }}>
          <RefreshCw className={loading ? "animate-spin" : ""} /> Refresh
        </Button>
      </div>

      {/* Link picker */}
      <div className="surface mt-8 rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative min-w-[200px] flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter your links…"
              className="pl-9"
            />
          </div>
          <Select value={selectedId} onChange={(e) => choose(e.target.value)} className="w-full sm:w-80">
            <option value="">All links (overview)</option>
            {options.map((link) => (
              <option key={link.shortId} value={link.shortId}>
                {link.title || link.shortId} — /{link.shortId}
              </option>
            ))}
          </Select>
        </div>
        {current && (
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border/50 pt-4">
            <Badge tone={statusTone(current.status)} dot className="capitalize">{current.status}</Badge>
            <a
              href={current.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-mono text-sm text-primary hover:underline"
            >
              {current.shortUrl} <ArrowUpRight className="size-3.5" />
            </a>
            <span className="truncate text-xs text-muted-foreground">{current.redirectURL}</span>
          </div>
        )}
      </div>

      {loading && !data && !overview ? (
        <Loader label="Crunching the numbers" />
      ) : (
        <>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard icon={MousePointerClick} label="Total clicks" value={stats.totalClicks || 0} hint={selectedId ? "On this link" : "Across all links"} accent="chart-1" />
            <StatCard icon={Users} label="Unique visitors" value={stats.uniqueVisitors || 0} hint="Distinct devices" accent="chart-2" />
            <StatCard icon={BarChart3} label={selectedId ? "Clicks / visitor" : "Active links"} value={stats.activeLinks || stats.totalLinks || 0} hint={selectedId ? "Engagement" : "Currently live"} accent="chart-3" />
            <StatCard icon={Globe2} label={selectedId ? "Referrers" : "Total links"} value={data ? (data.referrers?.length || 0) : (stats.totalLinks || 0)} hint={selectedId ? "Traffic sources" : "In your library"} accent="chart-4" />
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[2fr_1fr]">
            <Section title="Click timeline" subtitle={selectedId ? "Daily clicks for this link" : "Daily clicks across all your links"}>
              {timeline.length ? <LineChart data={timeline} height={210} /> : <p className="py-16 text-center text-sm text-muted-foreground">No clicks yet.</p>}
            </Section>
            <Section title="Devices" subtitle="Where people click from">
              {devices.length ? <DonutChart data={devices} label="clicks" /> : <p className="py-16 text-center text-sm text-muted-foreground">No device data yet.</p>}
            </Section>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-3">
            <Section title="Referrers" subtitle="Traffic sources">
              <BarList data={referrers.length ? referrers : data?.browsers || []} />
            </Section>
            <Section title="Browsers" subtitle="Browser breakdown">
              <BarList data={data?.browsers || []} />
            </Section>
            <Section title="Locations" subtitle="Top countries">
              <BarList data={data?.countries || []} />
            </Section>
          </div>

          {data?.visitors?.length > 0 && (
            <div className="surface mt-4 overflow-hidden rounded-2xl">
              <div className="flex items-center gap-2 border-b border-border/50 px-5 py-4">
                <MonitorSmartphone className="size-4 text-primary" />
                <h2 className="text-sm font-semibold">Top visitors</h2>
              </div>
              <div className="divide-y divide-border/50">
                {data.visitors.slice(0, 8).map((visitor, index) => (
                  <div key={`${visitor.ip}-${index}`} className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-sm">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs">{visitor.ip}</span>
                      <Badge tone="secondary">{visitor.device}</Badge>
                      <Badge tone="outline">{visitor.browser}</Badge>
                      {visitor.country !== "Unknown" && <Badge tone="info">{visitor.country}</Badge>}
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span>{formatNumber(visitor.visits)} visits</span>
                      <span>{formatDateTime(visitor.lastVisit)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!selectedId && (!overview?.topLinks?.length) && (
            <div className="surface mt-4 rounded-2xl py-14 text-center">
              <Inbox className="mx-auto size-9 text-muted-foreground/40" />
              <p className="mt-3 font-medium">No data to show yet</p>
              <p className="mt-1 text-sm text-muted-foreground">Create a link and share it — analytics appear here instantly.</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
