import { useState } from "react";
import { Download, Image, FileJson, FileImage, Loader2 } from "lucide-react";
import { useFlowStore } from "@/store/useFlowStore";
import { exportFlowAsJson, exportFlowAsPng, exportFlowAsSvg } from "@/lib/exportUtils";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function ExportPanel() {
  const { nodes, edges } = useFlowStore();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<"png" | "svg" | null>(null);

  const disabled = nodes.length === 0;

  async function handle(kind: "png" | "svg" | "json") {
    if (kind === "json") {
      exportFlowAsJson(nodes, edges);
      return;
    }
    try {
      setBusy(kind);
      if (kind === "png") await exportFlowAsPng();
      else await exportFlowAsSvg();
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="relative">
      <div className="glass-panel flex items-center gap-1 rounded-xl p-1.5 shadow-glass">
        <Button
          size="sm"
          variant={open ? "primary" : "ghost"}
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
        >
          <Download size={14} />
          Export
        </Button>
      </div>

      {open && (
        <div
          className={cn(
            "glass-panel absolute right-0 mt-2 w-48 rounded-xl p-1.5 shadow-glass animate-fadeInUp"
          )}
        >
          <button
            onClick={() => handle("png")}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-slate-300 hover:bg-white/5 hover:text-white"
          >
            {busy === "png" ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <FileImage size={14} />
            )}
            Export as PNG
          </button>
          <button
            onClick={() => handle("svg")}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-slate-300 hover:bg-white/5 hover:text-white"
          >
            {busy === "svg" ? (
              <Loader2 size={14} className="animate-spin" />
            ) : (
              <Image size={14} />
            )}
            Export as SVG
          </button>
          <button
            onClick={() => handle("json")}
            className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] text-slate-300 hover:bg-white/5 hover:text-white"
          >
            <FileJson size={14} />
            Export as JSON schema
          </button>
        </div>
      )}
    </div>
  );
}
