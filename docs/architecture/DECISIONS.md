# Architecture Decisions

Why we made the choices we did. Read this before making structural changes.

## 1. Why not "Login to your AI account"?

**Original ask:** Let users login to ChatGPT/Claude/Gemini with their existing accounts.

**Why we can't:** All major AI platforms explicitly prohibit third-party websites from routing requests through user subscription accounts. Anthropic cracked down on this in Feb 2026. OpenAI, Google, and xAI have identical prohibitions. Reverse-proxying user sessions, browser automation, and session cookie theft all violate ToS and can result in user account termination.

**What we did instead:** Hybrid Free + BYOK. Free models work instantly (Gemini, OpenRouter). Users can optionally paste API keys for premium models. Keys stay in localStorage, never stored server-side.

See: `research/political_question_system_design.md` for the full analysis.

## 2. Why localStorage instead of a database?

- **Zero cost** — no database hosting fees
- **Maximum privacy** — no server-side data storage, no breach risk
- **No auth needed** — no accounts, no sessions, no cookies
- **Instant onboarding** — user visits site, starts chatting immediately
- **Trade-off:** Conversations and keys are lost if browser data is cleared. No cross-device sync.

## 3. Why Vercel AI SDK v6 specifically?

The app was built on AI SDK v6 (the latest as of March 2026). Critical differences from v4/v5:

| v4/v5 | v6 |
|---|---|
| `import { useChat } from "ai/react"` | `import { useChat } from "@ai-sdk/react"` |
| `useChat({ api: "/api/chat", body: {...} })` | `useChat({ transport: new DefaultChatTransport({ api, body }) })` |
| Returns `{ input, setInput, handleSubmit, append, isLoading }` | Returns `{ messages, sendMessage, status, error }` |
| Messages have `content: string` | Messages have `parts: [{ type: "text", text: "..." }]` (UIMessage) |
| `result.toDataStreamResponse()` | `result.toUIMessageStreamResponse()` |

**If you need to upgrade the AI SDK**, the above mapping is the migration guide.

## 4. Why server-side prompt rewriting?

In auto mode, the prompt rewriter runs on the server (`/api/chat/route.ts`) rather than the client. Reasons:

1. **The rewritten prompt is never exposed to the user** — they see their original question, the AI sees the rewritten version
2. **Consistent behavior** — the rewriting happens regardless of client state
3. **The system prompt is also applied server-side** — keeps the political analyst persona private

In suggest mode, analysis runs on the client (to show suggestions before sending) but the actual rewritten prompt is still sent from the client → server → AI.

## 5. Why so many free models?

The app's value proposition is "works instantly for free." Having 18 free models means:
- If one model is rate-limited, users can switch to another
- Different models have different strengths for political analysis
- OpenRouter free models include Claude 4.6 Sonnet/Opus and GPT-4o Mini — name-brand models users recognize
- Gemini models are direct (not via OpenRouter) for reliability

## 6. Why OpenAI-compatible providers for DeepSeek, Mistral, xAI?

These providers all expose OpenAI-compatible API endpoints. Rather than installing dedicated SDK packages, we use `createOpenAI()` from `@ai-sdk/openai` with a custom `baseURL`. This:
- Reduces dependency count
- Uses a battle-tested SDK implementation
- Works identically for all OpenAI-compatible providers

```typescript
// xAI Grok — same pattern as DeepSeek, Mistral, OpenRouter
const xai = createOpenAI({ baseURL: "https://api.x.ai/v1", apiKey });
return xai(modelId);
```

## 7. Why rules-based analyzer instead of ML?

The prompt rewriter's analyzer uses keyword lists + regex patterns, not a machine learning model. Reasons:
- **Zero latency** — runs in <1ms, no API call needed
- **Zero cost** — no inference charges
- **Predictable** — easy to debug and extend
- **Small bundle** — no model weights to download
- **Good enough** — political keywords are well-defined; regex catches opinion patterns reliably

## 8. Why dark theme only (no light theme toggle)?

The landing page and all pages are hardcoded to `dark` class on `<html>`. A light/dark toggle was in the original plan (Phase 4) but hasn't been implemented yet. The design system has both `:root` and `.dark` variables defined in `globals.css`, so adding a toggle is straightforward — see `KNOWN_ISSUES.md`.

## 9. Why no conversation persistence?

Conversations are in-memory only (managed by `useChat`). They're lost on page refresh. This was a deliberate Phase 4 TODO. Adding persistence requires:
- Serializing `UIMessage[]` to localStorage
- Loading saved conversations on mount
- Managing multiple conversation threads (sidebar)

## 10. Font choices

- **Instrument Serif** — display/headlines. Authoritative, editorial feel. Loaded as a local font file.
- **Outfit** — body text. Geometric sans-serif, modern and clean. Loaded via Google Fonts.
- Chosen to evoke a "political intelligence briefing" aesthetic — Bloomberg Terminal meets political journal.
