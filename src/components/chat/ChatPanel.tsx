import { useEffect, useRef } from "react";
import { PanelLeftClose, Workflow } from "lucide-react";
import { useFlowStore } from "@/store/useFlowStore";
import { ChatMessage, TypingIndicator } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { Button } from "@/components/ui/Button";

export function ChatPanel() {
  const { messages, isGenerating, toggleChatCollapsed } = useFlowStore();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, isGenerating]);

  return (
    <div className="flex h-full w-full flex-col">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-3.5">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent/15 text-accent-soft">
            <Workflow size={14} />
          </div>
          <div>
            <h1 className="text-[13px] font-semibold text-slate-100">
              Flowchart Builder
            </h1>
            <p className="text-[11px] text-slate-500">Conversational diagramming</p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleChatCollapsed}
          title="Collapse chat panel"
        >
          <PanelLeftClose size={15} />
        </Button>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
      >
        {messages.map((m) => (
          <ChatMessage key={m.id} message={m} />
        ))}
        {isGenerating && <TypingIndicator />}
      </div>

      <ChatInput />
    </div>
  );
}
