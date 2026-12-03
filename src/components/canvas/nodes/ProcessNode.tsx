import { Handle, Position, type NodeProps } from "@xyflow/react";
import {
  Workflow,
  ArrowLeftRight,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import type { FlowNode } from "@/types/flow";
import { cn } from "@/lib/utils";

const KIND_ICON: Record<string, typeof Workflow> = {
  process: Workflow,
  io: ArrowLeftRight,
  security: ShieldCheck,
};

const STATUS_RING: Record<string, string> = {
  idle: "shadow-glass",
  active: "shadow-glow-accent",
  success: "shadow-glow-success",
  warning: "shadow-glass",
  fail: "shadow-glow-danger",
};

const STATUS_BORDER: Record<string, string> = {
  idle: "rgba(255,255,255,0.08)",
  active: "rgba(124,140,255,0.5)",
  success: "rgba(61,220,151,0.45)",
  warning: "rgba(255,180,84,0.45)",
  fail: "rgba(255,107,122,0.45)",
};

export function ProcessNode({ data, selected }: NodeProps<FlowNode>) {
  const Icon = KIND_ICON[data.kind] ?? Workflow;
  const status = data.status ?? "idle";

  return (
    <div
      className={cn(
        "glass-panel-soft min-w-[200px] max-w-[260px] rounded-xl border px-4 py-3 transition-all",
        STATUS_RING[status],
        selected && "ring-2 ring-accent/60"
      )}
      style={{ borderColor: STATUS_BORDER[status] }}
    >
      <Handle type="target" position={Position.Top} />
      <div className="flex items-start gap-2.5">
        <div
          className={cn(
            "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md",
            data.kind === "security"
              ? "bg-accent/15 text-accent-soft"
              : data.kind === "io"
              ? "bg-warn/15 text-warn"
              : "bg-white/5 text-slate-300"
          )}
        >
          <Icon size={13} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[13px] font-semibold text-slate-100">
            {data.label}
          </p>
          {data.description && (
            <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-400">
              {data.description}
            </p>
          )}
        </div>
        {status === "success" && (
          <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-success" />
        )}
        {status === "fail" && (
          <AlertTriangle size={14} className="mt-0.5 shrink-0 text-danger" />
        )}
      </div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
