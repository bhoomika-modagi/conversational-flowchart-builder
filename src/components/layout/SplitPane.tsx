import { PanelLeftOpen } from "lucide-react";
import { useFlowStore } from "@/store/useFlowStore";
import { ChatPanel } from "@/components/chat/ChatPanel";
import { FlowCanvas } from "@/components/canvas/FlowCanvas";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function SplitPane() {
  const { chatCollapsed, toggleChatCollapsed } = useFlowStore();

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-base-950">
      <aside
        className={cn(
          "glass-panel z-20 h-full shrink-0 border-r border-white/5 transition-all duration-300 ease-in-out",
          chatCollapsed ? "w-0 overflow-hidden opacity-0" : "w-[380px] opacity-100"
        )}
      >
        <div className="h-full w-[380px]">
          <ChatPanel />
        </div>
      </aside>

      {chatCollapsed && (
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleChatCollapsed}
          title="Expand chat panel"
          className="glass-panel absolute left-3 top-3 z-30 rounded-xl shadow-glass"
        >
          <PanelLeftOpen size={15} />
        </Button>
      )}

      <main className="relative min-w-0 flex-1">
        <FlowCanvas />
      </main>
    </div>
  );
}
