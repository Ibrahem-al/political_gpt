import { Sparkles } from "lucide-react";

export function StreamingIndicator() {
  return (
    <div className="flex gap-3 px-2 py-3 animate-fade-in">
      <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/15 border border-primary/20 mt-0.5">
        <Sparkles className="h-3.5 w-3.5 text-primary" />
      </div>
      <div className="flex items-center gap-1.5 pt-1">
        <div className="h-1.5 w-1.5 rounded-full bg-primary/60 pulse-dot" />
        <div
          className="h-1.5 w-1.5 rounded-full bg-primary/60 pulse-dot"
          style={{ animationDelay: "200ms" }}
        />
        <div
          className="h-1.5 w-1.5 rounded-full bg-primary/60 pulse-dot"
          style={{ animationDelay: "400ms" }}
        />
      </div>
    </div>
  );
}
