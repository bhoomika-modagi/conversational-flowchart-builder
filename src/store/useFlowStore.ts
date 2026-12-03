import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
} from "@xyflow/react";
import type { ChatMessage, FlowEdge, FlowNode, NodeStatus } from "@/types/flow";
import { parsePromptToFlow, summarizeGraph } from "@/lib/promptParser";
import { uid } from "@/lib/utils";

interface FlowState {
  nodes: FlowNode[];
  edges: FlowEdge[];
  messages: ChatMessage[];
  selectedNodeId: string | null;
  chatCollapsed: boolean;
  isGenerating: boolean;

  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;

  selectNode: (id: string | null) => void;
  updateNodeData: (id: string, patch: Partial<FlowNode["data"]>) => void;
  setNodeStatus: (id: string, status: NodeStatus) => void;
  deleteNode: (id: string) => void;
  addBlankNode: (kind: FlowNode["data"]["kind"], position?: { x: number; y: number }) => void;

  addMessage: (msg: Omit<ChatMessage, "id" | "createdAt">) => void;
  generateFromPrompt: (prompt: string) => Promise<void>;

  toggleChatCollapsed: () => void;
  clearFlow: () => void;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  text:
    'Describe a process and I\'ll draw it. Try something like "User registration flow with OAuth and email verification" or "Secure chat login with PIN authentication and encrypted message relay".',
  createdAt: Date.now(),
};

export const useFlowStore = create<FlowState>()(
  persist(
    (set, get) => ({
      nodes: [],
      edges: [],
      messages: [WELCOME_MESSAGE],
      selectedNodeId: null,
      chatCollapsed: false,
      isGenerating: false,

      onNodesChange: (changes) =>
        set({ nodes: applyNodeChanges(changes, get().nodes) as FlowNode[] }),

      onEdgesChange: (changes) =>
        set({ edges: applyEdgeChanges(changes, get().edges) as FlowEdge[] }),

      onConnect: (connection) =>
        set({
          edges: addEdge(
            {
              ...connection,
              id: uid("e"),
              style: { stroke: "#7c8cff" },
            },
            get().edges
          ) as FlowEdge[],
        }),

      selectNode: (id) => set({ selectedNodeId: id }),

      updateNodeData: (id, patch) =>
        set({
          nodes: get().nodes.map((n) =>
            n.id === id ? { ...n, data: { ...n.data, ...patch } } : n
          ),
        }),

      setNodeStatus: (id, status) =>
        set({
          nodes: get().nodes.map((n) =>
            n.id === id ? { ...n, data: { ...n.data, status } } : n
          ),
        }),

      deleteNode: (id) =>
        set({
          nodes: get().nodes.filter((n) => n.id !== id),
          edges: get().edges.filter((e) => e.source !== id && e.target !== id),
          selectedNodeId: get().selectedNodeId === id ? null : get().selectedNodeId,
        }),

      addBlankNode: (kind, position) =>
        set({
          nodes: [
            ...get().nodes,
            {
              id: uid("n"),
              type: kind,
              position: position ?? { x: 400, y: 80 },
              data: {
                label: `New ${kind}`,
                kind,
                status: "idle",
              },
            },
          ],
        }),

      addMessage: (msg) =>
        set({
          messages: [
            ...get().messages,
            { ...msg, id: uid("m"), createdAt: Date.now() },
          ],
        }),

      generateFromPrompt: async (prompt) => {
        const trimmed = prompt.trim();
        if (!trimmed) return;

        get().addMessage({ role: "user", text: trimmed });
        set({ isGenerating: true });

        // Simulate a short "thinking" delay so the UI reads naturally —
        // replace with a real async LLM call if desired (see README).
        await new Promise((r) => setTimeout(r, 550));

        const { nodes, edges } = parsePromptToFlow(trimmed);

        set({
          nodes,
          edges,
          selectedNodeId: null,
          isGenerating: false,
        });

        get().addMessage({
          role: "assistant",
          text: summarizeGraph(trimmed, nodes.length, edges.length),
        });
      },

      toggleChatCollapsed: () => set({ chatCollapsed: !get().chatCollapsed }),

      clearFlow: () =>
        set({
          nodes: [],
          edges: [],
          selectedNodeId: null,
          messages: [WELCOME_MESSAGE],
        }),
    }),
    {
      name: "flowchart-builder-state",
      version: 1,
      partialize: (state) => ({
        nodes: state.nodes,
        edges: state.edges,
        messages: state.messages,
      }),
    }
  )
);
