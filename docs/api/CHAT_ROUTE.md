# Chat API Route

**File:** `src/app/api/chat/route.ts`

The single serverless function that handles all AI communication.

## Endpoint

```
POST /api/chat
```

## Request Body

Sent by `DefaultChatTransport` from the AI SDK v6 client, merged with the `body` config:

```typescript
{
  // From AI SDK DefaultChatTransport (automatic)
  id: string,                    // Chat session ID
  messages: UIMessage[],         // Full conversation history

  // From our body config (set in ChatContainer)
  model: string,                 // Model ID, e.g., "gemini-2.5-flash"
  userApiKey?: string,           // User's API key for BYOK models (undefined for free models)
  rewriteMode: "auto" | "suggest" | "off"  // How to handle prompt rewriting
}
```

### UIMessage format (AI SDK v6)

```typescript
interface UIMessage {
  id: string;
  role: "user" | "assistant";
  parts: Array<{ type: "text"; text: string } | /* other part types */>;
}
```

**Important:** v6 UIMessages use `parts` array, not a `content` string. The route converts these to simple `{ role, content }` objects for `streamText()`.

## Response

Returns `result.toUIMessageStreamResponse()` — a streaming response in the AI SDK v6 UIMessage stream format. The client's `useChat` hook automatically parses this.

## Processing Pipeline

```
1. Parse body → extract messages, modelId, userApiKey, rewriteMode
2. Look up model → getModel(modelId) → ModelDefinition
3. Convert messages → UIMessage[].parts → { role, content }[]
4. Prompt rewriting (if auto mode):
   a. Extract last user message text
   b. analyzeQuestion() → is it political? what's the refusal risk?
   c. If political + risk > none → applyStrategy() rewrites the message
   d. getSystemPrompt() with strategy augmentation
5. Build AI provider → buildModel(provider, modelId, userApiKey)
6. streamText({ model, system, messages })
7. Return streaming response
```

## Provider Routing (buildModel)

| Provider | SDK | Base URL | Auth |
|---|---|---|---|
| `gemini` | `@ai-sdk/google` `createGoogleGenerativeAI` | Default (Google) | `GEMINI_API_KEY` env var or user key |
| `openrouter` | `@ai-sdk/openai` `createOpenAI` | `https://openrouter.ai/api/v1` | `OPENROUTER_API_KEY` env var or user key |
| `openai` | `@ai-sdk/openai` `createOpenAI` | Default (OpenAI) | User key required |
| `anthropic` | `@ai-sdk/anthropic` `createAnthropic` | Default (Anthropic) | User key required |
| `xai` | `@ai-sdk/openai` `createOpenAI` | `https://api.x.ai/v1` | User key required |
| `deepseek` | `@ai-sdk/openai` `createOpenAI` | `https://api.deepseek.com` | User key required |
| `mistral` | `@ai-sdk/openai` `createOpenAI` | `https://api.mistral.ai/v1` | User key required |

**Pattern:** Gemini and Anthropic have dedicated SDKs. Everything else (OpenRouter, xAI, DeepSeek, Mistral) uses the OpenAI SDK with a custom `baseURL` because they all have OpenAI-compatible APIs.

## Environment Variables

| Variable | Required | Purpose |
|---|---|---|
| `GEMINI_API_KEY` | Yes (for free Gemini models) | Google AI Studio API key |
| `OPENROUTER_API_KEY` | Yes (for free OpenRouter models) | OpenRouter API key |

These are set in Vercel dashboard for production, `.env.local` for local dev.

## Error Handling

- Unknown model → 400 response with "Unknown model"
- Missing BYOK key → thrown error "X API key required" → caught by AI SDK, sent to client as error
- Provider errors → propagated through the stream, client shows error message

## Timeout

`export const maxDuration = 60` — Vercel serverless function timeout set to 60 seconds for long AI generations.
