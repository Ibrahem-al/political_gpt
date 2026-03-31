"use client";

import { useEffect, useRef } from "react";
import type { UIMessage } from "ai";
import { MessageBubble } from "./MessageBubble";
import { StreamingIndicator } from "./StreamingIndicator";

interface MessageListProps {
  messages: UIMessage[];
  isLoading: boolean;
}

export function MessageList({ messages, isLoading }: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto py-6 space-y-1">
      {messages.map((message, i) => (
        <MessageBubble
          key={message.id}
          message={message}
          isLast={i === messages.length - 1}
        />
      ))}
      {isLoading && messages[messages.length - 1]?.role === "user" && (
        <StreamingIndicator />
      )}
      <div ref={bottomRef} />
    </div>
  );
}
