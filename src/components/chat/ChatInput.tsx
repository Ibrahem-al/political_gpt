"use client";

import { useRef, useEffect } from "react";
import { Send, Loader2, KeyRound } from "lucide-react";
import { ModelSelector } from "./ModelSelector";
import type { ModelDefinition } from "@/lib/providers/types";
import Link from "next/link";

interface ChatInputProps {
  input: string;
  setInput: (value: string) => void;
  onSubmit: (e?: React.FormEvent) => void;
  isLoading: boolean;
  selectedModel: string;
  onModelChange: (model: string) => void;
  availableModels: ModelDefinition[];
  needsKey: boolean;
}

export function ChatInput({
  input,
  setInput,
  onSubmit,
  isLoading,
  selectedModel,
  onModelChange,
  availableModels,
  needsKey,
}: ChatInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight, 200) + "px";
    }
  }, [input]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSubmit();
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        <div className="glass-card rounded-2xl overflow-hidden transition-all focus-within:border-primary/30 focus-within:shadow-[0_0_20px_-6px_oklch(0.65_0.2_265_/_20%)]">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask any political question..."
            rows={1}
            disabled={isLoading}
            className="w-full resize-none bg-transparent px-4 pt-3.5 pb-2 text-[14px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none disabled:opacity-50"
          />

          <div className="flex items-center justify-between px-3 pb-2.5">
            <ModelSelector
              selectedModel={selectedModel}
              onModelChange={onModelChange}
              models={availableModels}
            />

            <div className="flex items-center gap-2">
              {needsKey && (
                <Link
                  href="/settings"
                  className="flex items-center gap-1 text-[11px] text-amber-400/80 hover:text-amber-400 transition-colors"
                >
                  <KeyRound className="h-3 w-3" />
                  Add API key
                </Link>
              )}
              <button
                type="submit"
                disabled={!input.trim() || isLoading || needsKey}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/90 text-primary-foreground transition-all hover:bg-primary disabled:opacity-30 disabled:hover:bg-primary/90"
              >
                {isLoading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Send className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      <p className="mt-2 text-center text-[10px] text-muted-foreground/30">
        AI-generated analysis. Verify claims independently.
      </p>
    </div>
  );
}
