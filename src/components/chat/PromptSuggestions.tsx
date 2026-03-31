"use client";

import { Wand2, X } from "lucide-react";
import type { PromptSuggestion } from "@/lib/prompt-rewriter";

interface PromptSuggestionsProps {
  original: string;
  suggestions: PromptSuggestion[];
  onSelect: (suggestion: PromptSuggestion) => void;
  onDismiss: () => void;
}

export function PromptSuggestions({
  original,
  suggestions,
  onSelect,
  onDismiss,
}: PromptSuggestionsProps) {
  return (
    <div className="mx-auto mb-4 max-w-2xl animate-fade-up">
      <div className="glass-card rounded-xl p-4 border-primary/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Wand2 className="h-3.5 w-3.5 text-primary" />
            <span className="text-[12px] font-medium text-primary/90">
              This question might get a hedged response. Try one of these:
            </span>
          </div>
          <button
            onClick={onDismiss}
            className="flex items-center gap-1 text-[11px] text-muted-foreground/60 hover:text-muted-foreground transition-colors"
          >
            <X className="h-3 w-3" />
            Send as-is
          </button>
        </div>

        <div className="space-y-2">
          {suggestions.map((s) => (
            <button
              key={s.strategy}
              onClick={() => onSelect(s)}
              className="w-full text-left rounded-lg border border-border/30 bg-background/50 px-3 py-2.5 transition-all hover:border-primary/30 hover:bg-accent/30"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-semibold text-primary/70 tracking-wider uppercase">
                  {s.label}
                </span>
              </div>
              <p className="text-[12px] text-muted-foreground leading-relaxed line-clamp-2">
                {s.rewritten}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
