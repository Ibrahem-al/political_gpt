"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useMemo, Suspense } from "react";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { WelcomeScreen } from "./WelcomeScreen";
import { PromptSuggestions } from "./PromptSuggestions";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useApiKeys } from "@/hooks/useApiKeys";
import {
  FREE_MODELS,
  BYOK_MODELS,
  ALL_MODELS,
  getModel,
  getProviderKeyName,
} from "@/lib/providers";
import {
  analyzeQuestion,
  getSuggestions,
} from "@/lib/prompt-rewriter";
import type { RewriteMode, PromptSuggestion } from "@/lib/prompt-rewriter";
import { useRateLimit } from "@/hooks/useRateLimit";

function ChatContainerInner() {
  const searchParams = useSearchParams();
  const initialQuestion = searchParams.get("q");
  const sentInitialRef = useRef(false);

  const [selectedModel, setSelectedModel] = useLocalStorage(
    "pgpt-model",
    "gemini-2.5-flash"
  );
  const [rewriteMode] = useLocalStorage<RewriteMode>(
    "pgpt-rewrite-mode",
    "auto"
  );
  const { keys, hasKey } = useApiKeys();

  const [suggestions, setSuggestions] = useState<PromptSuggestion[]>([]);
  const [pendingMessage, setPendingMessage] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [rateLimitError, setRateLimitError] = useState("");

  const rateLimit = useRateLimit({ maxPerMinute: 15, maxPerDay: 150 });

  // Clear rate limit error when countdown finishes
  useEffect(() => {
    if (rateLimitError && !rateLimit.isLimited) {
      setRateLimitError("");
    }
  }, [rateLimit.isLimited, rateLimitError]);

  // Build available models set (models the user can actually use)
  const availableModelIds = new Set([
    ...FREE_MODELS.map((m) => m.id),
    ...BYOK_MODELS.filter((m) => {
      const keyName = getProviderKeyName(m.provider);
      return keyName ? hasKey(keyName as keyof typeof keys) : false;
    }).map((m) => m.id),
  ]);

  const modelDef = getModel(selectedModel);
  const providerKeyName = modelDef
    ? getProviderKeyName(modelDef.provider)
    : undefined;
  const needsKey =
    modelDef?.tier === "byok" &&
    (!providerKeyName || !hasKey(providerKeyName as keyof typeof keys));

  const userApiKey =
    modelDef && providerKeyName
      ? keys[providerKeyName as keyof typeof keys]
      : undefined;

  const transport = useMemo(
    () =>
      new DefaultChatTransport({
        api: "/api/chat",
        body: {
          model: selectedModel,
          userApiKey,
          rewriteMode,
        },
      }),
    [selectedModel, userApiKey, rewriteMode]
  );

  const {
    messages,
    sendMessage,
    status,
    error,
  } = useChat({ transport });

  const isLoading = status === "submitted" || status === "streaming";

  // Send initial question from URL
  useEffect(() => {
    if (initialQuestion && !sentInitialRef.current && messages.length === 0) {
      sentInitialRef.current = true;
      setTimeout(() => {
        sendMessage({ text: initialQuestion });
      }, 100);
    }
  }, [initialQuestion, messages.length, sendMessage]);

  const handleSubmit = () => {
    if (!inputValue.trim() || isLoading || needsKey) return;

    if (!rateLimit.checkLimit()) {
      if (rateLimit.dailyRemaining <= 0) {
        setRateLimitError("Daily request limit reached. Try again tomorrow or use a BYOK model.");
      } else {
        setRateLimitError(`Too many requests. Try again in ${rateLimit.retryAfterSeconds}s.`);
      }
      return;
    }
    setRateLimitError("");

    if (rewriteMode === "suggest") {
      const analysis = analyzeQuestion(inputValue);
      if (analysis.isPolitical && analysis.refusalRisk !== "none") {
        const s = getSuggestions(inputValue);
        if (s.length > 0) {
          setSuggestions(s);
          setPendingMessage(inputValue);
          setInputValue("");
          return;
        }
      }
    }

    rateLimit.recordRequest();
    sendMessage({ text: inputValue });
    setInputValue("");
  };

  const handleSuggestionSelect = (suggestion: PromptSuggestion) => {
    setSuggestions([]);
    rateLimit.recordRequest();
    sendMessage({ text: suggestion.rewritten });
  };

  const handleSuggestionDismiss = () => {
    setSuggestions([]);
    rateLimit.recordRequest();
    sendMessage({ text: pendingMessage });
    setPendingMessage("");
  };

  return (
    <div className="flex flex-1 flex-col max-w-3xl w-full mx-auto px-4">
      {messages.length === 0 && !isLoading ? (
        <WelcomeScreen
          onQuestionClick={(q) => {
            if (!rateLimit.checkLimit()) {
              setRateLimitError("Too many requests. Please wait a moment.");
              return;
            }
            setRateLimitError("");
            rateLimit.recordRequest();
            sendMessage({ text: q });
          }}
        />
      ) : (
        <MessageList messages={messages} isLoading={isLoading} />
      )}

      {suggestions.length > 0 && (
        <PromptSuggestions
          original={pendingMessage}
          suggestions={suggestions}
          onSelect={handleSuggestionSelect}
          onDismiss={handleSuggestionDismiss}
        />
      )}

      {rateLimitError && (
        <div className="mx-auto mb-3 max-w-2xl rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-[13px] text-amber-500">
          {rateLimitError}
          {rateLimit.retryAfterSeconds > 0 && (
            <span className="ml-1 font-mono font-semibold">{rateLimit.retryAfterSeconds}s</span>
          )}
        </div>
      )}

      {error && (
        <div className="mx-auto mb-3 max-w-2xl rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-[13px] text-destructive">
          {error.message || "Something went wrong. Please try again."}
        </div>
      )}

      <div className="sticky bottom-0 pb-4 pt-2 bg-gradient-to-t from-background via-background to-transparent">
        <ChatInput
          input={inputValue}
          setInput={setInputValue}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          selectedModel={selectedModel}
          onModelChange={setSelectedModel}
          allModels={ALL_MODELS}
          availableModelIds={availableModelIds}
          needsKey={needsKey}
        />
      </div>
    </div>
  );
}

export function ChatContainer() {
  return (
    <Suspense>
      <ChatContainerInner />
    </Suspense>
  );
}
