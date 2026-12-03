<div align="center">

# 🔀 Conversational Flowchart Builder
### **Interactive Visual Diagramming & Natural-Language Workflow Studio**

*A modern split-pane flowchart and workflow builder engineered with **React, TypeScript, Vite, React Flow, Zustand, and Tailwind CSS**—transforming natural-language prompts into editable node-based diagrams with live property editing and instant export.*

<p>
  <img src="https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/React_Flow-Custom_Nodes-FF0072?style=for-the-badge&logo=react&logoColor=white" alt="React Flow" />
  <img src="https://img.shields.io/badge/Zustand-useFlowStore-443E38?style=for-the-badge&logo=react&logoColor=white" alt="Zustand" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-Vite-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

[🔄 Studio Workflow](#-studio-workflow) • [✨ Core Features](#-core-features) • [🏗️ Project Structure](#%EF%B8%8F-project-structure) • [🚀 Quick Start](#-quick-start)

</div>

---

### 🔄 Studio Workflow

| Step | Stage | Action & System Behavior |
| :---: | :--- | :--- |
| **1** | **💬 Conversational Prompting** | Describe a workflow, algorithm, or conditional logic inside the `ChatPanel`. |
| **2** | **🧠 Natural-Language Parsing** | `promptParser.ts` extracts sequential steps, start/end terminators, and decision branches. |
| **3** | **🎨 Custom Node Rendering** | Renders specialized `StartEndNode`, `ProcessNode`, and `DecisionNode` components on `FlowCanvas`. |
| **4** | **✏️ Live Node Inspection** | Select any node in the `NodeEditor` sidebar to customize labels, node types, and connections. |
| **5** | **📤 Multi-Format Export** | Export finished diagrams directly from `ExportPanel` via `exportUtils.ts`. |

---

### ✨ Core Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>💬 Conversational Prompt-to-Graph</h3>
      <ul>
        <li><b>Split-Pane Workspace:</b> Side-by-side <code>SplitPane</code> layout pairing a conversational chat interface with a live interactive diagram canvas.</li>
        <li><b>Rule-Based Prompt Parser:</b> Dedicated <code>promptParser.ts</code> engine converts plain-English workflow descriptions into structured nodes and directed edges.</li>
        <li><b>Custom Semantic Nodes:</b> Purpose-built React Flow node components for <b>Start/End</b>, <b>Process</b>, and <b>Decision</b> blocks.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🎛️ Visual Editor, State & Export</h3>
      <ul>
        <li><b>Interactive FlowCanvas:</b> Smooth zoom, pan, minimap, grid snapping, and direct edge wiring powered by <b>React Flow</b>.</li>
        <li><b>Node Inspector Sidebar:</b> Real-time <code>NodeEditor</code> panel to modify node properties and labels on the fly.</li>
        <li><b>Centralized Zustand Store:</b> Type-safe graph state management in <code>useFlowStore.ts</code> paired with one-click export utilities.</li>
      </ul>
    </td>
  </tr>
</table>

---

### 🏗️ Project Structure

<pre>
conversational-flowchart-builder/
├── index.html                          # Application entry HTML
├── package.json                        # Dependencies &amp; Vite build scripts
├── tailwind.config.ts                  # Tailwind CSS theme configuration
├── tsconfig.json                       # Strict TypeScript compiler config
└── src/
    ├── App.tsx                         # Main SplitPane workspace layout
    ├── main.tsx                        # React DOM root mount
    ├── components/
    │   ├── canvas/
    │   │   ├── FlowCanvas.tsx          # Interactive React Flow canvas &amp; controls
    │   │   └── nodes/                  # StartEndNode, ProcessNode, DecisionNode
    │   ├── chat/                       # ChatPanel, ChatInput, ChatMessage
    │   ├── layout/SplitPane.tsx        # Resizable / responsive dual-pane layout
    │   ├── sidebar/                    # NodeEditor &amp; ExportPanel
    │   └── ui/                         # Reusable Button, Input, Panel &amp; Select primitives
    ├── lib/
    │   ├── promptParser.ts             # Natural-language to flowchart graph parser
    │   └── exportUtils.ts              # Diagram export helpers
    ├── store/useFlowStore.ts           # Zustand global graph &amp; chat state store
    └── types/flow.ts                   # TypeScript interfaces for nodes, edges &amp; messages
</pre>

---

### 🚀 Quick Start

#### 1️⃣ Clone the repository
<pre>
git clone https://github.com/bhoomika-modagi/conversational-flowchart-builder.git
cd conversational-flowchart-builder
</pre>

#### 2️⃣ Install dependencies & start dev server
<pre>
npm install
npm run dev
</pre>
Open **`http://localhost:5173`** in your browser.

---

<div align="center">

### 👩‍💻 Built by **Bhoomika Modagi**
*Final-Year B.E. Computer Science & Engineering (2027) • Akshaya Institute of Technology, Tumkuru*

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat-square&logo=github&logoColor=white)](https://github.com/bhoomika-modagi)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/bhoomika-modagi)
[![Email](https://img.shields.io/badge/Email-EA4335?style=flat-square&logo=gmail&logoColor=white)](mailto:bhoomikamodagi26@gmail.com)

</div>
