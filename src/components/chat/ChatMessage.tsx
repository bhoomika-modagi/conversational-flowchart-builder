import { Bot, User } from "lucide-react";
import type { ChatMessage as ChatMessageType } from "@/types/flow";
import { cn } from "@/lib/utils";

export function ChatMessage({ message }: { message: ChatMessageType }) {
  const isUser = message.role === "user";
  return (
    <div
      className={cn(
        "flex animate-fadeInUp gap-2.5",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <div
        className={cn(
          "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
          isUser ? "bg-accent/20 text-accent-soft" : "bg-white/5 text-slate-300"
        )}
      >
        {isUser ? <User size={12} /> : <Bot size={12} />}
      </div>
      <div
        className={cn(
          "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed",
          isUser
            ? "rounded-tr-sm bg-accent/15 text-slate-100 border border-accent/20"
            : "rounded-tl-sm glass-panel-soft text-slate-300"
        )}
      >
        {message.text}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <div className="flex animate-fadeInUp gap-2.5">
      <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-300">
        <Bot size={12} />
      </div>
      <div className="glass-panel-soft flex items-center gap-1 rounded-2xl rounded-tl-sm px-4 py-3">
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 [animation-delay:0ms]" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 [animation-delay:150ms]" />
        <span className="typing-dot h-1.5 w-1.5 rounded-full bg-slate-400 [animation-delay:300ms]" />
      </div>
    </div>
  );
}
