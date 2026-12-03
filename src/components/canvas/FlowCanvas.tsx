import { useCallback, useMemo } from "react";
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  Panel,
  useReactFlow,
  type NodeMouseHandler,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { LayoutGrid, Trash2, Plus } from "lucide-react";
import { useFlowStore } from "@/store/useFlowStore";
import { nodeTypes } from "./nodes";
import { Button } from "@/components/ui/Button";
import { ExportPanel } from "@/components/sidebar/ExportPanel";
import { NodeEditor } from "@/components/sidebar/NodeEditor";

function statusColor(status: string) {
  switch (status) {
    case "success":
      return "#3ddc97";
    case "fail":
      return "#ff6b7a";
    case "warning":
      return "#ffb454";
    case "active":
      return "#7c8cff";
    default:
      return "#3a3f4f";
  }
}

export function FlowCanvas() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    selectNode,
    selectedNodeId,
    addBlankNode,
    clearFlow,
  } = useFlowStore();

  const { fitView } = useReactFlow();

  const onNodeClick: NodeMouseHandler = useCallback(
    (_, node) => selectNode(node.id),
    [selectNode]
  );

  const onPaneClick = useCallback(() => selectNode(null), [selectNode]);

  const miniMapNodeColor = useMemo(
    () => (n: { data?: Record<string, unknown> }) =>
      statusColor((n.data?.status as string) ?? "idle"),
    []
  );

  return (
    <div className="relative h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.15}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
        defaultEdgeOptions={{ type: "smoothstep" }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1}
          color="#2a2f3d"
        />
        <Controls showInteractive={false} />
        <MiniMap
          pannable
          zoomable
          nodeColor={miniMapNodeColor}
          maskColor="rgba(8,9,12,0.6)"
        />

        <Panel position="top-left" className="!m-3 flex flex-col gap-2">
          <div className="glass-panel flex items-center gap-1 rounded-xl p-1.5 shadow-glass">
            <Button
              size="sm"
              variant="ghost"
              title="Auto-layout / fit view"
              onClick={() => fitView({ duration: 400, padding: 0.2 })}
            >
              <LayoutGrid size={14} />
              Fit view
            </Button>
            <Button
              size="sm"
              variant="ghost"
              title="Add a blank process node"
              onClick={() =>
                addBlankNode("process", {
                  x: 400 + Math.random() * 120,
                  y: 60 + Math.random() * 120,
                })
              }
            >
              <Plus size={14} />
              Node
            </Button>
            <Button
              size="sm"
              variant="ghost"
              title="Clear canvas"
              onClick={clearFlow}
              className="hover:text-danger"
            >
              <Trash2 size={14} />
            </Button>
          </div>
        </Panel>

        <Panel position="top-right" className="!m-3">
          <ExportPanel />
        </Panel>
      </ReactFlow>

      {selectedNodeId && (
        <div className="absolute right-3 top-[72px] z-10 w-[300px] animate-fadeInUp">
          <NodeEditor />
        </div>
      )}
    </div>
  );
}
