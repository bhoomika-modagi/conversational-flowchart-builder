import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Play, Square } from "lucide-react";
import type { FlowNode } from "@/types/flow";
import { cn } from "@/lib/utils";

export function StartEndNode({ data, selected }: NodeProps<FlowNode>) {
  const isStart = data.kind === "start";
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold shadow-glass glass-panel-soft transition-all",
        isStart
          ? "border-success/40 text-success"
          : "border-danger/40 text-danger",
        selected && "ring-2 ring-accent/60"
      )}
      style={{
        borderColor: isStart
          ? "rgba(61,220,151,0.4)"
          : "rgba(255,107,122,0.4)",
      }}
    >
      {!isStart && (
        <Handle type="target" position={Position.Top} />
      )}
      {isStart ? <Play size={13} /> : <Square size={13} />}
      <span>{data.label}</span>
      {isStart && <Handle type="source" position={Position.Bottom} />}
    </div>
  );
}
