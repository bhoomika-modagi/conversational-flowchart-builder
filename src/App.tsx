import { ReactFlowProvider } from "@xyflow/react";
import { SplitPane } from "@/components/layout/SplitPane";

export default function App() {
  return (
    <ReactFlowProvider>
      <SplitPane />
    </ReactFlowProvider>
  );
}
