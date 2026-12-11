import { useId, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Download, Palette, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { cn } from "@/lib/utils";

const PRESETS = [
  { name: "Midnight", fg: "#111827", bg: "#ffffff" },
  { name: "Indigo", fg: "#4f46e5", bg: "#eef2ff" },
  { name: "Ocean", fg: "#0e7490", bg: "#ecfeff" },
  { name: "Forest", fg: "#047857", bg: "#ecfdf5" },
  { name: "Sunset", fg: "#be123c", bg: "#fff1f2" },
];

export default function QRCodePanel({ value, className, compact = false }) {
  const id = useId().replace(/:/g, "");
  const [fg, setFg] = useState(PRESETS[0].fg);
  const [bg, setBg] = useState(PRESETS[0].bg);
  const [size, setSize] = useState(compact ? 160 : 220);
  const [level, setLevel] = useState("M");

  const download = () => {
    const canvas = document.getElementById(`qr-${id}`);
    if (!canvas) return;
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = "tinywrap-qr.png";
    link.click();
    toast.success("QR code downloaded");
  };

  const copyImage = async () => {
    const canvas = document.getElementById(`qr-${id}`);
    if (!canvas) return;
    try {
      const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
      await navigator.clipboard.write([new ClipboardItem({ "image/png": blob })]);
      toast.success("QR code copied to clipboard");
    } catch {
      toast.error("Your browser doesn't support image copying");
    }
  };

  const applyPreset = (preset) => {
    setFg(preset.fg);
    setBg(preset.bg);
  };

  return (
    <div className={cn("flex flex-col items-center gap-4", className)}>
      <div className="relative rounded-2xl border border-border/70 bg-white p-4 shadow-xl shadow-black/10">
        <QRCodeCanvas
          id={`qr-${id}`}
          value={value}
          size={size}
          fgColor={fg}
          bgColor={bg}
          level={level}
          includeMargin
          className="rounded-lg"
        />
      </div>

      {!compact && (
        <>
          <div className="flex flex-wrap justify-center gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.name}
                type="button"
                onClick={() => applyPreset(preset)}
                title={preset.name}
                className={cn(
                  "size-7 rounded-full border-2 transition hover:scale-110",
                  fg === preset.fg && bg === preset.bg ? "border-primary" : "border-border"
                )}
                style={{ background: `linear-gradient(135deg, ${preset.fg} 50%, ${preset.bg} 50%)` }}
              />
            ))}
            <label className="flex size-7 cursor-pointer items-center justify-center rounded-full border border-border text-muted-foreground transition hover:border-primary hover:text-foreground" title="Custom color">
              <Palette className="size-3.5" />
              <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="sr-only" />
            </label>
          </div>

          <div className="grid w-full grid-cols-2 gap-3">
            <label className="space-y-1.5">
              <span className="text-xs text-muted-foreground">Size</span>
              <Select value={String(size)} onChange={(e) => setSize(Number(e.target.value))}>
                <option value="160">Small</option>
                <option value="220">Medium</option>
                <option value="300">Large</option>
              </Select>
            </label>
            <label className="space-y-1.5">
              <span className="text-xs text-muted-foreground">Error correction</span>
              <Select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option value="L">Low</option>
                <option value="M">Medium</option>
                <option value="Q">High</option>
                <option value="H">Highest</option>
              </Select>
            </label>
          </div>
        </>
      )}

      <div className="flex w-full gap-2">
        <Button onClick={download} className="flex-1" variant="gradient">
          <Download /> Download
        </Button>
        {!compact && (
          <Button onClick={copyImage} variant="outline" size="icon" aria-label="Copy QR image">
            <Copy />
          </Button>
        )}
      </div>
    </div>
  );
}
