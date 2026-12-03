import { X, Trash2 } from "lucide-react";
import { useFlowStore } from "@/store/useFlowStore";
import { GlassPanel } from "@/components/ui/Panel";
import { Input, Textarea } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import type { NodeKind, NodeStatus } from "@/types/flow";

const KIND_OPTIONS: { value: NodeKind; label: string }[] = [
  { value: "process", label: "Process" },
  { value: "decision", label: "Decision" },
  { value: "io", label: "Input / Output" },
  { value: "security", label: "Security" },
  { value: "start", label: "Start" },
  { value: "end", label: "End" },
];

const STATUS_OPTIONS: { value: NodeStatus; label: string }[] = [
  { value: "idle", label: "Idle" },
  { value: "active", label: "Active" },
  { value: "success", label: "Success" },
  { value: "warning", label: "Warning" },
  { value: "fail", label: "Fail" },
];

export function NodeEditor() {
  const { nodes, selectedNodeId, selectNode, updateNodeData, deleteNode } =
    useFlowStore();

  const node = nodes.find((n) => n.id === selectedNodeId);
  if (!node) return null;

  return (
    <GlassPanel className="p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Node properties
        </h3>
        <button
          onClick={() => selectNode(null)}
          className="rounded-md p-1 text-slate-500 hover:bg-white/5 hover:text-slate-200"
        >
          <X size={14} />
        </button>
      </div>

      <div className="space-y-3">
        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-400">
            Label
          </label>
          <Input
            value={node.data.label}
            onChange={(e) => updateNodeData(node.id, { label: e.target.value })}
          />
        </div>

        <div>
          <label className="mb-1 block text-[11px] font-medium text-slate-400">
            Description
          </label>
          <Textarea
            rows={3}
            placeholder="Optional notes for this step…"
            value={node.data.description ?? ""}
            onChange={(e) =>
              updateNodeData(node.id, { description: e.target.value })
            }
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-400">
              Type
            </label>
            <Select
              value={node.data.kind}
              onChange={(e) =>
                updateNodeData(node.id, { kind: e.target.value as NodeKind })
              }
            >
              {KIND_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-400">
              Status
            </label>
            <Select
              value={node.data.status}
              onChange={(e) =>
                updateNodeData(node.id, {
                  status: e.target.value as NodeStatus,
                })
              }
            >
              {STATUS_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <Button
          variant="danger"
          size="sm"
          className="w-full"
          onClick={() => deleteNode(node.id)}
        >
          <Trash2 size={13} />
          Delete node
        </Button>
      </div>
    </GlassPanel>
  );
}
