import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import DateTimePicker from "@/components/ui/datetime-picker";
import { updateLink } from "@/lib/api";

export default function EditLinkModal({ link, open, onClose, onSaved }) {
  const [title, setTitle] = useState("");
  const [tags, setTags] = useState("");
  const [expiresAt, setExpiresAt] = useState(null);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!link) return;
    setTitle(link.title || "");
    setTags((link.tags || []).join(", "));
    setExpiresAt(link.expiresAt || null);
    setIsActive(link.isActive !== false);
  }, [link]);

  const save = async () => {
    setSaving(true);
    try {
      await updateLink({
        shortId: link.shortId,
        title,
        tags: tags.split(",").map((tag) => tag.trim()).filter(Boolean),
        expiresAt: expiresAt || null,
        isActive,
      });
      toast.success("Link updated");
      onSaved?.();
      onClose?.();
    } catch (error) {
      toast.error(error?.response?.data?.msg || "Could not update link");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Edit link"
      description={`Short link: ${link?.shortId || ""}`}
    >
      <div className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Display title</span>
          <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Summer campaign" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">Tags</span>
          <Input value={tags} onChange={(e) => setTags(e.target.value)} placeholder="marketing, social (comma separated)" />
        </label>
        <div className="space-y-1.5">
          <span className="block text-sm font-medium">Expires at</span>
          <DateTimePicker value={expiresAt} onChange={setExpiresAt} placeholder="No expiry (active forever)" />
          <span className="block text-xs text-muted-foreground">Leave empty to keep this link active forever.</span>
        </div>
        <div className="flex items-center justify-between rounded-xl border border-border/70 bg-secondary/30 p-3.5">
          <div>
            <p className="text-sm font-medium">Link active</p>
            <p className="text-xs text-muted-foreground">Disabled links show a helpful page instead of redirecting.</p>
          </div>
          <Toggle checked={isActive} onChange={setIsActive} label="Link active" />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={save} disabled={saving} variant="gradient">
            {saving ? "Saving…" : "Save changes"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
