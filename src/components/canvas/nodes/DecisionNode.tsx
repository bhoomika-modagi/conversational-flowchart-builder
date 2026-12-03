import { Handle, Position, type NodeProps } from "@xyflow/react";
import { GitBranch } from "lucide-react";
import type { FlowNode } from "@/types/flow";
import { cn } from "@/lib/utils";

export function DecisionNode({ data, selected }: NodeProps<FlowNode>) {
  return (
    <div className="relative flex h-[110px] w-[170px] items-center justify-center">
      <div
        className={cn(
          "absolute inset-0 rotate-45 rounded-xl border shadow-glass glass-panel-soft transition-all",
          selected && "ring-2 ring-accent/60"
        )}
        style={{ borderColor: "rgba(255,180,84,0.4)" }}
      />
      <Handle
        type="target"
        position={Position.Top}
        style={{ left: "50%" }}
      />
      <div className="relative z-10 flex flex-col items-center gap-1 px-4 text-center">
        <GitBranch size={13} className="text-warn" />
        <span className="text-[12px] font-semibold leading-tight text-slate-100">
          {data.label}
        </span>
      </div>
      <Handle
        type="source"
        position={Position.Bottom}
        id="bottom"
        style={{ left: "50%" }}
      />
      <Handle
        type="source"
        position={Position.Right}
        id="right"
        style={{ top: "50%" }}
      />
    </div>
  );
}
