"use client";

import { useState } from "react";
import type { UIMessage } from "ai";
import { Copy, Check, User, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  message: UIMessage;
  isLast: boolean;
}

function getMessageText(message: UIMessage): string {
  return (
    message.parts
      ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
      .map((p) => p.text)
      .join("\n") || ""
  );
}

export function MessageBubble({ message, isLast }: MessageBubbleProps) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === "user";
  const text = getMessageText(message);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "group animate-fade-up px-2 py-3",
        isLast && "animate-fade-up"
      )}
    >
      <div className="flex gap-3">
        {/* Avatar */}
        <div
          className={cn(
            "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg mt-0.5",
            isUser
              ? "bg-accent border border-border/50"
              : "bg-primary/15 border border-primary/20"
          )}
        >
          {isUser ? (
            <User className="h-3.5 w-3.5 text-muted-foreground" />
          ) : (
            <Sparkles className="h-3.5 w-3.5 text-primary" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[12px] font-medium text-muted-foreground">
              {isUser ? "You" : "PoliticalGPT"}
            </span>
          </div>

          <div
            className={cn(
              "text-[14px] leading-relaxed",
              isUser ? "text-foreground" : "text-foreground/90"
            )}
          >
            <div className="whitespace-pre-wrap break-words">{text}</div>
          </div>

          {/* Copy button */}
          {!isUser && text && (
            <button
              onClick={handleCopy}
              className="mt-2 flex items-center gap-1 text-[11px] text-muted-foreground/50 hover:text-muted-foreground transition-colors opacity-0 group-hover:opacity-100"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  Copy
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
