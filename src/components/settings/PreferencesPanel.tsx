"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { RewriteMode } from "@/lib/prompt-rewriter/types";

const rewriteModes: { value: RewriteMode; label: string; description: string }[] = [
  {
    value: "auto",
    label: "Auto-rewrite",
    description: "Silently rewrites political questions for better answers",
  },
  {
    value: "suggest",
    label: "Suggest alternatives",
    description: "Shows rewritten options you can choose from",
  },
  {
    value: "off",
    label: "Off",
    description: "Sends questions as-is with only the analyst system prompt",
  },
];

export function PreferencesPanel() {
  const [rewriteMode, setRewriteMode] = useLocalStorage<RewriteMode>(
    "pgpt-rewrite-mode",
    "auto"
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[15px] font-semibold mb-1">Prompt Rewriting</h2>
        <p className="text-[13px] text-muted-foreground">
          Choose how PoliticalGPT handles political questions that might get
          refused or hedged.
        </p>
      </div>

      <div className="space-y-2">
        {rewriteModes.map((mode) => (
          <button
            key={mode.value}
            onClick={() => setRewriteMode(mode.value)}
            className={`w-full text-left glass-card rounded-xl px-4 py-3 transition-all ${
              rewriteMode === mode.value
                ? "border-primary/30 bg-primary/5"
                : "hover:border-border/60"
            }`}
          >
            <div className="flex items-center gap-2 mb-0.5">
              <div
                className={`h-2 w-2 rounded-full ${
                  rewriteMode === mode.value
                    ? "bg-primary"
                    : "bg-muted-foreground/20"
                }`}
              />
              <span className="text-[13px] font-medium">{mode.label}</span>
            </div>
            <p className="text-[12px] text-muted-foreground ml-4">
              {mode.description}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
