import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, History } from "lucide-react";
import { toast } from "sonner";
import LinkTable from "./LinkTable";
import QRModal from "./QRModal";
import EditLinkModal from "./EditLinkModal";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { deleteLink, fetchLinks } from "@/lib/api";

export default function UrlHistory() {
  const navigate = useNavigate();
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [needsAuth, setNeedsAuth] = useState(false);
  const [qrLink, setQrLink] = useState(null);
  const [editLink, setEditLink] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteLink(deleteTarget.shortId);
      toast.success("Link deleted");
      setDeleteTarget(null);
      load();
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not delete link");
    } finally {
      setDeleting(false);
    }
  };

  const load = useCallback(async () => {
    try {
      const data = await fetchLinks({ limit: 5, sort: "newest" });
      setLinks(data.links || []);
      setNeedsAuth(false);
    } catch (error) {
      if (error?.response?.status === 401) setNeedsAuth(true);
      else toast.error("Could not load your recent links");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary">
            <History className="size-3.5" /> Your activity
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight">Recent links</h2>
          <p className="mt-1 text-sm text-muted-foreground">The last five links you created — manage all of them from the dashboard.</p>
        </div>
        <Link to="/dashboard">
          <Button variant="outline" size="sm">
            View dashboard <ArrowRight className="size-4" />
          </Button>
        </Link>
      </div>

      <div className="surface overflow-hidden rounded-2xl">
        {needsAuth ? (
          <div className="px-6 py-14 text-center">
            <History className="mx-auto size-9 text-muted-foreground/40" />
            <p className="mt-3 font-medium">Sign in to see your links</p>
            <p className="mt-1 text-sm text-muted-foreground">Your shortened links are tied to your account.</p>
            <Link to="/login" className="mt-4 inline-block">
              <Button variant="gradient" size="sm">Sign in</Button>
            </Link>
          </div>
        ) : (
          <LinkTable
            links={links}
            onQR={setQrLink}
            onEdit={setEditLink}
            onDelete={setDeleteTarget}
            onAnalytics={(link) => navigate(`/analytics?link=${link.shortId}`)}
          />
        )}
        {loading && !needsAuth && (
          <div className="flex items-center justify-center gap-2 py-10 text-sm text-muted-foreground">
            <span className="size-4 animate-spin rounded-full border-2 border-primary border-t-transparent" />
            Loading your links…
          </div>
        )}
      </div>

      <QRModal link={qrLink} open={Boolean(qrLink)} onClose={() => setQrLink(null)} />
      <EditLinkModal link={editLink} open={Boolean(editLink)} onClose={() => setEditLink(null)} onSaved={load} />

      <Modal open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Delete this link?" size="sm">
        <p className="text-sm text-muted-foreground">
          <span className="font-mono text-foreground">{deleteTarget?.shortId}</span> will stop working
          immediately. This cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
          <Button variant="destructive" onClick={confirmDelete} disabled={deleting}>
            {deleting ? "Deleting…" : "Delete link"}
          </Button>
        </div>
      </Modal>
    </section>
  );
}
