# Chat System Components

**Directory:** `src/components/chat/`

## Component Hierarchy

```
ChatPage (src/app/chat/page.tsx)
└── Header
└── ChatContainer (orchestrator)
    ├── WelcomeScreen          (shown when no messages)
    │   └── Example questions (clickable)
    ├── MessageList            (shown when messages exist)
    │   ├── MessageBubble[]    (one per message)
    │   └── StreamingIndicator (shown during generation)
    ├── PromptSuggestions      (shown in suggest mode)
    └── ChatInput
        └── ModelSelector      (embedded in input bar)
└── Footer
```

## ChatContainer

**File:** `ChatContainer.tsx`
**Role:** The orchestrator — owns all chat state, connects everything.

**Key responsibilities:**
- Manages the AI SDK `useChat` hook with `DefaultChatTransport`
- Computes `availableModels` (free + BYOK where user has keys)
- Detects if selected model needs a key (`needsKey`)
- Handles the suggest mode flow (analyze → show suggestions → send chosen)
- Passes initial question from URL (`?q=...`) to `sendMessage`

**Important implementation detail:** The `transport` is `useMemo`'d with dependencies `[selectedModel, userApiKey, rewriteMode]`. Changing any of these creates a new transport, which creates a new chat session (messages reset). This is intentional — switching models starts a fresh conversation.

**URL parameter support:** If `/chat?q=Is+gun+control+effective%3F` is visited, the question is auto-sent on mount via `useEffect` with a ref guard to prevent double-sending in StrictMode.

## MessageList

**File:** `MessageList.tsx`
**Props:** `messages: UIMessage[], isLoading: boolean`

Auto-scrolls to bottom when messages change or loading state changes. Shows `StreamingIndicator` when the last message is from the user and the AI is generating.

## MessageBubble

**File:** `MessageBubble.tsx`
**Props:** `message: UIMessage, isLast: boolean`

Renders a single message with:
- **Avatar:** User icon (muted) or Sparkles icon (primary/indigo) for AI
- **Label:** "You" or "PoliticalGPT"
- **Content:** Extracted from `message.parts` via `getMessageText()` helper
- **Copy button:** Appears on hover for AI messages. Copies text to clipboard.

**Text extraction:**
```typescript
function getMessageText(message: UIMessage): string {
  return message.parts
    ?.filter((p) => p.type === "text")
    .map((p) => p.text)
    .join("\n") || "";
}
```

## ChatInput

**File:** `ChatInput.tsx`
**Props:** `input, setInput, onSubmit, isLoading, selectedModel, onModelChange, availableModels, needsKey`

Features:
- Auto-resizing textarea (up to 200px)
- Enter to send, Shift+Enter for newline
- Model selector (bottom-left of input)
- Send button with loading spinner
- "Add API key" warning link when BYOK model selected without key
- Glass card styling with glow on focus

## ModelSelector

**File:** `ModelSelector.tsx`
**Props:** `selectedModel, onModelChange, models`

A dropdown menu showing all available models:
- **Free models section** — always shown, all 18 free models
- **BYOK sections** — grouped by provider (OpenAI, Anthropic, xAI, DeepSeek, Mistral), only shown if user has that provider's key
- **Category badges** — color-coded: flagship (amber), fast (emerald), reasoning (purple), budget (sky), open-source (orange)
- **"free" badge** — shown on all free models
- **ScrollArea** — max height 420px with scrollbar for the long list
- Green dot indicator next to currently selected model name

## WelcomeScreen

**File:** `WelcomeScreen.tsx`
**Props:** `onQuestionClick: (question: string) => void`

Shown when conversation is empty. Contains:
- PoliticalGPT logo
- "What do you want to know?" heading
- 6 example questions in 3 categories (Policy Analysis, Comparative, Evidence-Based)
- Clicking any question triggers `sendMessage`

## StreamingIndicator

**File:** `StreamingIndicator.tsx`
**Props:** None

Three pulsing indigo dots with staggered animation delays (0ms, 200ms, 400ms). Uses the `pulse-dot` CSS animation from `globals.css`.

## PromptSuggestions

**File:** `PromptSuggestions.tsx`
**Props:** `original, suggestions, onSelect, onDismiss`

Shown in suggest mode when a political question is detected:
- Header: "This question might get a hedged response. Try one of these:"
- 3 suggestion cards, each with strategy label + preview of rewritten text
- "Send as-is" dismiss button
- Selecting a suggestion sends the rewritten version
- Dismissing sends the original message unchanged
