# Conversational Flowchart Builder

A split-screen app that turns a plain-English process description into a live,
editable flowchart. Left panel: chat. Right panel: an infinite React Flow
canvas. Dark-mode-first glassmorphism UI (Inter font, slate palette, accent
glow), inspired by Linear / Raycast — not a WhatsApp clone.

## Stack

- **React 18 + TypeScript + Vite**
- **Tailwind CSS** — custom `base`/`accent` palette, glass utility classes in `src/index.css`
- **@xyflow/react (React Flow v12)** — canvas, pan/zoom, minimap, custom node types
- **Zustand** (`persist` middleware) — flow + chat state, auto-saved to `localStorage`
- **lucide-react** — icon set
- **html-to-image** — client-side PNG/SVG export of the canvas

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. Build for production with `npm run build`
(outputs to `dist/`).

## How it works

1. Type a process description in the chat panel (or click a suggestion chip).
2. `src/lib/promptParser.ts` — a dependency-free, rule-based parser — splits
   the sentence into steps, classifies each as `start` / `end` / `process` /
   `decision` / `io` / `security` based on keyword heuristics, and lays the
   result out top-to-bottom. Decision steps automatically get a "Fail" branch
   with a retry loop, mirroring classic auth/validation flowcharts.
3. The graph is pushed into the Zustand store, which drives the React Flow
   canvas. `localStorage` persistence means a page refresh restores your
   session (chat history + diagram).
4. **Bidirectional editing**: click any node to open the properties panel
   (top-right overlay) and edit its label, description, type, or status, or
   delete it. Drag from a node's handle to add your own connections.
5. **Export**: the Export button (top-right, above the canvas) offers PNG,
   SVG, or a JSON schema (`{ version, generatedAt, nodes, edges }`) download.

### Swapping in a real LLM for parsing

`promptParser.ts` is intentionally offline/heuristic so the app runs with
zero backend. To upgrade it to true NLP-driven generation, replace the body
of `parsePromptToFlow` (or better, make `generateFromPrompt` in
`src/store/useFlowStore.ts` async-call your backend) with a request to the
Anthropic API, prompting the model to return JSON in the same
`{ nodes, edges }` shape used by `src/types/flow.ts`, then feed that straight
into the store.

## Project structure

```
src/
  components/
    layout/SplitPane.tsx        # collapsible chat + full-viewport canvas
    chat/                       # ChatPanel, ChatMessage, ChatInput
    canvas/
      FlowCanvas.tsx            # React Flow wrapper, toolbar, minimap
      nodes/                    # StartEndNode, ProcessNode, DecisionNode
    sidebar/
      NodeEditor.tsx            # bidirectional node property editor
      ExportPanel.tsx           # PNG / SVG / JSON export menu
    ui/                         # Button, Input, Select, GlassPanel primitives
  lib/
    promptParser.ts             # text -> {nodes, edges} heuristic engine
    exportUtils.ts               # PNG/SVG/JSON export helpers
    utils.ts                    # cn(), uid(), downloadBlob()
  store/useFlowStore.ts         # zustand store (+ localStorage persistence)
  types/flow.ts                 # shared Node/Edge/ChatMessage types
```

## Packaging the repo as a .zip

`zip-project.js` bundles this entire repository into `project.zip` using
**only Node's built-in `fs`, `path`, and `zlib` modules** — no `archiver`,
no extra install, no network access required:

```bash
node zip-project.js
```

This writes `project.zip` to the project root (excluding `node_modules`,
`dist`, and `.git`). Unzip it anywhere and run `npm install && npm run dev`.

## Notes

- All node/edge state and chat history persist locally via
  `localStorage` under the key `flowchart-builder-state`. Use the trash icon
  in the canvas toolbar to reset.
- The MiniMap node colors reflect each node's `status` (idle / active /
  success / warning / fail) so you can see health-of-flow at a glance.
- No analytics, telemetry, or external API calls are made by default.
