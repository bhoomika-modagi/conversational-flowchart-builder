import type { Edge, Node } from "@xyflow/react";

export type NodeKind =
  | "start"
  | "end"
  | "process"
  | "decision"
  | "io"
  | "security";

export type NodeStatus = "idle" | "active" | "success" | "warning" | "fail";

export interface FlowNodeData extends Record<string, unknown> {
  label: string;
  description?: string;
  kind: NodeKind;
  status: NodeStatus;
}

export type FlowNode = Node<FlowNodeData>;
export type FlowEdge = Edge;

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  createdAt: number;
}

export interface FlowGraph {
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export interface FlowSchemaExport {
  version: 1;
  generatedAt: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
}
