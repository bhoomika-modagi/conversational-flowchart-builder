import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowUp, Sparkles } from "lucide-react";
import { Textarea } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useFlowStore } from "@/store/useFlowStore";

const SUGGESTIONS = [
  "User registration flow with OAuth and email verification",
  "Secure chat login with PIN authentication and encrypted relay",
  "E-commerce checkout with payment validation and order confirmation",
];

export function ChatInput() {
  const [value, setValue] = useState("");
  const { generateFromPrompt, isGenerating } = useFlowStore();
  const ref = useRef<HTMLTextAreaElement>(null);

  async function submit(text?: string) {
    const prompt = (text ?? value).trim();
    if (!prompt || isGenerating) return;
    setValue("");
    await generateFromPrompt(prompt);
    ref.current?.focus();
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  }

  return (
    <div className="border-t border-white/5 p-3">
      {value.length === 0 && (
        <div className="mb-2 flex flex-wrap gap-1.5">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              onClick={() => submit(s)}
              className="flex items-center gap-1 rounded-full border border-base-600 bg-base-800/50 px-2.5 py-1 text-[11px] text-slate-400 transition-colors hover:border-accent/40 hover:text-slate-200"
            >
              <Sparkles size={10} className="text-accent-soft" />
              {s.length > 42 ? s.slice(0, 39) + "…" : s}
            </button>
          ))}
        </div>
      )}
      <div className="flex items-end gap-2 rounded-xl border border-base-600 bg-base-800/60 p-2 focus-within:border-accent/50 focus-within:ring-1 focus-within:ring-accent/30">
        <Textarea
          ref={ref}
          rows={1}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Describe a process to generate a flowchart…"
          className="max-h-32 min-h-[36px] border-none bg-transparent p-1 focus:ring-0"
          style={{ height: "auto" }}
        />
        <Button
          variant="primary"
          size="icon"
          disabled={!value.trim() || isGenerating}
          onClick={() => submit()}
          title="Generate flowchart"
        >
          <ArrowUp size={15} />
        </Button>
      </div>
      <p className="mt-1.5 text-center text-[10px] text-slate-600">
        Enter to generate · Shift+Enter for a new line
      </p>
    </div>
  );
}
