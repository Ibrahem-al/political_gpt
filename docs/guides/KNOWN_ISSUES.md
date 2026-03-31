# Known Issues & TODOs

## Current Limitations

### No conversation persistence
Messages are in-memory only (managed by `useChat`). Refreshing the page clears the conversation. To add persistence:
- Serialize `UIMessage[]` to localStorage
- Load on mount
- Consider adding a conversation sidebar for multiple threads

### No light theme toggle
The app is dark-only. The CSS has both `:root` and `.dark` variables (identical values). To add a toggle:
- Use `next-themes` (already installed: `"next-themes": "^0.4.6"`)
- Add a `ThemeProvider` in `layout.tsx`
- Create light theme values in `globals.css` `:root`
- Add toggle button in Header

### Switching models resets conversation
Because `DefaultChatTransport` is recreated (via `useMemo`) when `selectedModel` changes, the chat session resets. This is currently intentional but could confuse users. To preserve messages across model switches, the transport would need to be decoupled from model selection.

### No markdown rendering in AI responses
AI responses are displayed as plain text (`whitespace-pre-wrap`). Many AI models return markdown (headers, lists, bold, etc.) which would look better rendered. To add:
- Install `react-markdown` and `remark-gfm`
- Replace the `<div className="whitespace-pre-wrap">` in `MessageBubble.tsx` with `<ReactMarkdown>`
- Add appropriate Tailwind prose styling

### No streaming token display for suggest mode
In suggest mode, the original question is shown in the message list, but the AI actually receives the rewritten version. There's no indication to the user of what was actually sent.

### OpenRouter rate limits
Free models via OpenRouter are rate-limited to ~20 requests/minute and ~200 requests/day. The app doesn't currently display remaining quota or handle rate limit errors gracefully. Would benefit from:
- Catching 429 errors specifically
- Showing a countdown timer
- Auto-switching to a different free model

### No input validation on API keys
Keys are stored as-is. No format validation (e.g., checking that OpenAI keys start with `sk-`). Users could paste invalid keys and get confusing errors.

## Not Yet Implemented (from original plan)

These were in the plan but not yet built:

- [ ] Conversation history persistence in localStorage
- [ ] Dark/light theme toggle
- [ ] Mobile-optimized layout testing and fixes
- [ ] Rate limit handling with user-friendly error messages and countdown
- [ ] Loading states and skeleton screens
- [ ] Smooth page transitions

## Model Staleness

Model IDs change frequently. The current catalog was researched March 31, 2026. Models may be deprecated, renamed, or pricing may change. Refresh the model catalog periodically — see `docs/guides/ADDING_MODELS.md`.

## AI SDK v6 Instability

The Vercel AI SDK v6 is relatively new and the API may continue to change. Key watch areas:
- `UIMessage` format could evolve
- `DefaultChatTransport` options might change
- `toUIMessageStreamResponse()` could be renamed
- Provider SDKs may add/remove options

If upgrading the `ai` or `@ai-sdk/*` packages, check the changelog carefully and reference `docs/api/AI_SDK_V6.md` for the current patterns.
