# Architecture Overview

## System Diagram

```
┌─────────────────────────────────────────────────────────┐
│                      BROWSER                             │
│                                                          │
│  ┌──────────────┐    ┌──────────────┐   ┌────────────┐  │
│  │  Landing Page │    │   Chat Page  │   │  Settings  │  │
│  │   (/)         │    │   (/chat)    │   │ (/settings)│  │
│  └──────────────┘    └──────┬───────┘   └─────┬──────┘  │
│                             │                   │        │
│                    ┌────────┴────────┐          │        │
│                    │  ChatContainer  │          │        │
│                    │  (orchestrator) │          │        │
│                    └───────┬────────┘          │        │
│                            │                    │        │
│         ┌──────────────────┼────────────────────┘        │
│         │                  │                             │
│  ┌──────┴──────┐   ┌──────┴───────┐   ┌─────────────┐  │
│  │ useApiKeys  │   │ Prompt       │   │ useLocal    │  │
│  │ (localStorage│   │ Rewriter     │   │ Storage     │  │
│  │  API keys)  │   │ (client-side │   │ (prefs)     │  │
│  └─────────────┘   │  analysis)   │   └─────────────┘  │
│                    └──────┬───────┘                     │
│                           │                              │
│              ┌────────────┴────────────┐                 │
│              │   DefaultChatTransport  │                 │
│              │ (Vercel AI SDK v6)      │                 │
│              └────────────┬────────────┘                 │
│                           │ POST /api/chat               │
└───────────────────────────┼──────────────────────────────┘
                            │
┌───────────────────────────┼──────────────────────────────┐
│                    VERCEL SERVERLESS                      │
│                           │                              │
│              ┌────────────┴────────────┐                 │
│              │   /api/chat/route.ts    │                 │
│              │                         │                 │
│              │  1. Parse request       │                 │
│              │  2. Rewrite prompt      │                 │
│              │     (server-side)       │                 │
│              │  3. Build AI provider   │                 │
│              │  4. streamText()        │                 │
│              │  5. Stream response     │                 │
│              └────────────┬────────────┘                 │
│                           │                              │
│         ┌─────────────────┼─────────────────┐            │
│         │                 │                 │            │
│    ┌────┴─────┐    ┌──────┴─────┐    ┌──────┴─────┐     │
│    │  Gemini  │    │ OpenRouter │    │  BYOK      │     │
│    │(dev key) │    │ (dev key)  │    │(user key)  │     │
│    └────┬─────┘    └──────┬─────┘    └──────┬─────┘     │
│         │                 │                 │            │
└─────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │
          ▼                 ▼                 ▼
    Google Gemini     OpenRouter API    OpenAI / Anthropic /
    API (free)        (free models)    xAI / DeepSeek / Mistral
```

## Request Flow (Step by Step)

### 1. User types a question
The user types into `ChatInput` component. On Enter/Send:

### 2. Client-side analysis (suggest mode only)
If `rewriteMode === "suggest"`, the `ChatContainer` runs `analyzeQuestion()` from the prompt rewriter. If the question is political with refusal risk, it shows `PromptSuggestions` with 3 alternative phrasings. User picks one or dismisses.

### 3. Message sent via AI SDK transport
`ChatContainer` calls `sendMessage({ text: "..." })` from `@ai-sdk/react`'s `useChat` hook. The `DefaultChatTransport` sends a POST to `/api/chat` with:
```json
{
  "id": "chat-id",
  "messages": [{ "id": "msg-1", "role": "user", "parts": [{ "type": "text", "text": "..." }] }],
  "model": "gemini-2.5-flash",
  "userApiKey": "sk-...",
  "rewriteMode": "auto"
}
```

### 4. Server-side processing
`/api/chat/route.ts`:
1. Parses the request body
2. Looks up the model definition in `lib/providers/index.ts`
3. Converts `UIMessage[]` (with `parts`) to simple `{ role, content }` format
4. If `rewriteMode === "auto"`, runs the prompt rewriter on the last user message
5. Builds the appropriate AI provider using `buildModel()`
6. Calls `streamText()` with the system prompt + messages
7. Returns `result.toUIMessageStreamResponse()`

### 5. Streaming response
The AI SDK streams tokens back to the client. `useChat` updates `messages` reactively. `MessageBubble` renders each token as it arrives.

## Key Architecture Decisions

1. **All prompt rewriting happens server-side in auto mode** — the rewritten prompt is never shown to the user (except via the "rewritten" badge). In suggest mode, analysis happens client-side.

2. **Free models use developer API keys stored in Vercel env vars** — `GEMINI_API_KEY` and `OPENROUTER_API_KEY`. These are never exposed to the client.

3. **BYOK models use user API keys passed transiently** — The key goes from localStorage → request body → serverless function → AI provider. It is never stored on the server.

4. **No database, no auth, no accounts** — Everything is localStorage. This means zero infrastructure cost and maximum privacy, but conversations are lost if the user clears browser data.

5. **Vercel AI SDK v6** — The app uses the v6 API which has `UIMessage` (with `parts`), `DefaultChatTransport`, `sendMessage()`, and `toUIMessageStreamResponse()`. This is different from v4/v5 which used `useChat({ api })`, `append()`, `input`/`setInput`, and `toDataStreamResponse()`.
