# Vercel AI SDK v6 Reference

The app uses AI SDK v6 (`ai@6.0.142`, `@ai-sdk/react@3.0.144`). This document covers the v6 API patterns used in this project and how they differ from v4/v5 (which most tutorials reference).

## Packages

```json
{
  "ai": "^6.0.142",           // Core: streamText, UIMessage, DefaultChatTransport
  "@ai-sdk/react": "^3.0.144", // React hooks: useChat
  "@ai-sdk/google": "^3.0.54", // Google Gemini provider
  "@ai-sdk/openai": "^3.0.49", // OpenAI provider (also used for OpenRouter, xAI, DeepSeek, Mistral)
  "@ai-sdk/anthropic": "^3.0.64" // Anthropic Claude provider
}
```

## Client Side: useChat

```typescript
import { useChat } from "@ai-sdk/react";          // NOT "ai/react" or "ai"
import { DefaultChatTransport } from "ai";

const transport = useMemo(
  () => new DefaultChatTransport({
    api: "/api/chat",       // Endpoint URL
    body: { model, userApiKey, rewriteMode },  // Extra body fields
  }),
  [model, userApiKey, rewriteMode]
);

const { messages, sendMessage, status, error } = useChat({ transport });
```

### Key Differences from v4/v5

| What | v4/v5 | v6 |
|---|---|---|
| Import | `from "ai/react"` or `from "ai"` | `from "@ai-sdk/react"` |
| Config | `useChat({ api, body })` | `useChat({ transport: new DefaultChatTransport({ api, body }) })` |
| Input | `input` / `setInput` / `handleSubmit()` | Manage your own `useState` + call `sendMessage({ text })` |
| Send message | `append({ role: "user", content: "..." })` | `sendMessage({ text: "..." })` |
| Loading state | `isLoading` boolean | `status`: `"ready"` / `"submitted"` / `"streaming"` / `"error"` |
| Message format | `{ role, content: string }` | `UIMessage { role, parts: [{ type: "text", text }] }` |

### Message Format (UIMessage)

```typescript
interface UIMessage {
  id: string;
  role: "user" | "assistant";
  parts: Array<
    | { type: "text"; text: string }
    | { type: "tool-invocation"; toolName: string; ... }
    | { type: "file"; ... }
    // etc.
  >;
}
```

**To extract text from a UIMessage:**
```typescript
const text = message.parts
  ?.filter((p): p is { type: "text"; text: string } => p.type === "text")
  .map((p) => p.text)
  .join("\n") || "";
```

### Status Values

```typescript
type ChatStatus = "submitted" | "streaming" | "ready" | "error";

const isLoading = status === "submitted" || status === "streaming";
```

## Server Side: streamText + toUIMessageStreamResponse

```typescript
import { streamText, type UIMessage } from "ai";

export async function POST(req: Request) {
  const body = await req.json();
  // body.messages is UIMessage[] — needs conversion for streamText

  const convertedMessages = body.messages.map((msg: UIMessage) => ({
    role: msg.role,
    content: msg.parts
      ?.filter((p: any) => p.type === "text")
      .map((p: any) => p.text)
      .join("\n") || "",
  }));

  const result = streamText({
    model: provider(modelId),
    system: systemPrompt,
    messages: convertedMessages,
  });

  return result.toUIMessageStreamResponse();  // NOT toDataStreamResponse()
}
```

### Key Differences from v4/v5

| What | v4/v5 | v6 |
|---|---|---|
| Response | `result.toDataStreamResponse()` | `result.toUIMessageStreamResponse()` |
| Input messages | `{ role, content }` directly | `UIMessage` with `parts` — must convert |
| Timeout | `export const maxDuration = 60` | Same |

## Provider Creation Patterns

```typescript
// Google Gemini — dedicated SDK
import { createGoogleGenerativeAI } from "@ai-sdk/google";
const google = createGoogleGenerativeAI({ apiKey });
const model = google("gemini-2.5-flash");

// Anthropic — dedicated SDK
import { createAnthropic } from "@ai-sdk/anthropic";
const anthropic = createAnthropic({ apiKey });
const model = anthropic("claude-opus-4-6");

// OpenAI — dedicated SDK
import { createOpenAI } from "@ai-sdk/openai";
const openai = createOpenAI({ apiKey });
const model = openai("gpt-5.4");

// OpenAI-compatible (xAI, DeepSeek, Mistral, OpenRouter) — same SDK, custom baseURL
const xai = createOpenAI({ baseURL: "https://api.x.ai/v1", apiKey });
const model = xai("grok-4.20-0309-reasoning");
```

## Common Pitfalls

1. **Don't import `useChat` from `"ai"` or `"ai/react"`** — it's in `"@ai-sdk/react"` in v6
2. **Don't use `toDataStreamResponse()`** — use `toUIMessageStreamResponse()` for the useChat transport to work
3. **Don't assume `message.content` exists** — v6 UIMessages use `message.parts` array
4. **Don't pass `compatibility: "compatible"` to `createOpenAI()`** — this option was removed in v6
5. **Don't pass `delayDuration` to `TooltipProvider`** — the prop was removed in the latest shadcn/radix version
6. **`DefaultChatTransport` must be memoized** — recreating it on every render creates a new chat session
