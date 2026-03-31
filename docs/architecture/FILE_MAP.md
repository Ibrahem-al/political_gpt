# File Map

Every file in the project, its purpose, and what it depends on.

## App Routes

| File | Purpose | Key Dependencies |
|---|---|---|
| `src/app/layout.tsx` | Root layout — fonts (Outfit + Instrument Serif), dark theme class, TooltipProvider wrapper | `globals.css`, `@/components/ui/tooltip` |
| `src/app/page.tsx` | Landing page — hero section, feature cards, example questions, CTAs. Server component (no "use client"). | `lucide-react`, `next/link` |
| `src/app/chat/page.tsx` | Chat page — thin wrapper that renders Header + ChatContainer + Footer | `Header`, `Footer`, `ChatContainer` |
| `src/app/settings/page.tsx` | Settings page — API key management + preferences panel | `Header`, `Footer`, `ApiKeyManager`, `PreferencesPanel` |
| `src/app/about/page.tsx` | About page — how prompt rewriting works, privacy info, disclaimer. Server component. | `Header`, `Footer`, `lucide-react` |
| `src/app/api/chat/route.ts` | **THE API ROUTE** — serverless function that proxies AI requests. Handles prompt rewriting, provider routing, streaming. | `ai`, `@ai-sdk/google`, `@ai-sdk/openai`, `@ai-sdk/anthropic`, `lib/providers`, `lib/prompt-rewriter` |
| `src/app/globals.css` | Design system — custom dark theme (oklch colors), noise texture, glass cards, glow effects, animations, scrollbar styling | Tailwind CSS v4, shadcn |
| `src/app/fonts/InstrumentSerif-Regular.ttf` | Local font file for display/headline typography | Used by `layout.tsx` via `next/font/local` |

## Components

### Chat Components (`src/components/chat/`)

| File | Purpose | Props | Key Behavior |
|---|---|---|---|
| `ChatContainer.tsx` | **THE ORCHESTRATOR** — manages all chat state, model selection, prompt rewriting, AI SDK integration | None (reads URL params) | Uses `useChat()` with `DefaultChatTransport`, manages `sendMessage`, suggestion flow |
| `MessageList.tsx` | Scrollable message list with auto-scroll to bottom | `messages: UIMessage[], isLoading: boolean` | Auto-scrolls on new messages/loading state change |
| `MessageBubble.tsx` | Single message — user or AI avatar, text content, copy button | `message: UIMessage, isLast: boolean` | Extracts text from `UIMessage.parts`, copy to clipboard |
| `ChatInput.tsx` | Textarea with auto-resize, model selector, send button, "add API key" warning | `input, setInput, onSubmit, isLoading, selectedModel, onModelChange, availableModels, needsKey` | Enter to send, Shift+Enter for newline, auto-resize up to 200px |
| `ModelSelector.tsx` | Dropdown showing all available models grouped by free/provider with category badges | `selectedModel, onModelChange, models` | Groups BYOK by provider, shows category badges (flagship/fast/reasoning/budget/open-source), ScrollArea for long list |
| `WelcomeScreen.tsx` | Shown when no messages — logo, heading, 6 example questions in 3 categories | `onQuestionClick: (question: string) => void` | Clicking a question triggers `sendMessage` |
| `StreamingIndicator.tsx` | Three pulsing dots shown while AI is generating | None | CSS animation only |
| `PromptSuggestions.tsx` | Shows 3 alternative phrasings when suggest mode detects a political question | `original, suggestions, onSelect, onDismiss` | Dismiss sends original, selecting sends rewritten version |

### Layout Components (`src/components/layout/`)

| File | Purpose |
|---|---|
| `Header.tsx` | Sticky header — logo, nav links (Chat, Settings, About), active state highlighting |
| `Footer.tsx` | Disclaimer text — "AI-generated analysis, verify independently" |

### Settings Components (`src/components/settings/`)

| File | Purpose |
|---|---|
| `ApiKeyManager.tsx` | Lists all 7 providers with ApiKeyInput for each. Defines provider metadata (name, description, placeholder, docs URL). |
| `ApiKeyInput.tsx` | Single API key input — show/hide toggle, edit/remove buttons, external "Get key" link |
| `PreferencesPanel.tsx` | Rewrite mode selector — auto-rewrite / suggest alternatives / off |

### UI Components (`src/components/ui/`)

shadcn/ui components (auto-generated, do not edit directly): `button`, `input`, `textarea`, `card`, `badge`, `dialog`, `select`, `tooltip`, `tabs`, `dropdown-menu`, `separator`, `scroll-area`, `sheet`, `switch`

## Library Code

### Prompt Rewriter (`src/lib/prompt-rewriter/`)

| File | Purpose | Exports |
|---|---|---|
| `types.ts` | TypeScript interfaces for the rewriter system | `StrategyType`, `RefusalRisk`, `RewriteMode`, `AnalysisResult`, `RewriteResult`, `PromptSuggestion` |
| `analyzer.ts` | Rules-based political question detector — keyword lists, regex patterns, risk scoring | `analyzeQuestion(message) → AnalysisResult` |
| `strategies.ts` | 6 prompt rewriting functions + suggestion generator | `applyStrategy(strategy, message) → string`, `generateSuggestions(message) → PromptSuggestion[]` |
| `system-prompts.ts` | Base system prompt + strategy-specific augmentations | `BASE_SYSTEM_PROMPT`, `STRATEGY_PROMPTS` |
| `index.ts` | Barrel file — combines analyzer + strategies + system prompts into high-level API | `rewritePrompt()`, `getSuggestions()`, `getSystemPrompt()`, `analyzeQuestion()` |

### Providers (`src/lib/providers/`)

| File | Purpose | Exports |
|---|---|---|
| `types.ts` | TypeScript types for the provider system | `ModelDefinition`, `ProviderType`, `ModelCategory` |
| `index.ts` | Complete model catalog (18 free + 21 BYOK) + helper functions | `FREE_MODELS`, `BYOK_MODELS`, `ALL_MODELS`, `getModel()`, `getProviderKeyName()` |

### Utils (`src/lib/`)

| File | Purpose |
|---|---|
| `utils.ts` | shadcn utility — `cn()` for merging Tailwind classes |

## Hooks (`src/hooks/`)

| File | Purpose | Return |
|---|---|---|
| `useLocalStorage.ts` | Generic localStorage hook with SSR safety | `[value, setValue, isLoaded]` |
| `useApiKeys.ts` | CRUD for API keys across 7 providers | `{ keys, setKey, removeKey, hasKey, isLoaded }` |

## Config Files

| File | Purpose |
|---|---|
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript config — `@/*` alias to `./src/*` |
| `next.config.ts` | Next.js config (default) |
| `tailwind.config.ts` | Tailwind config (shadcn setup) |
| `components.json` | shadcn/ui configuration |
| `.env.local` | Local environment variables — `GEMINI_API_KEY`, `OPENROUTER_API_KEY` |
| `.claude/` | Claude Code skill config (UI UX Pro Max installed) |

## Research Files

| File | Purpose |
|---|---|
| `research/ai_regulations_and_navigation.md` | AI regulations by region + navigation strategies |
| `research/political_question_system_design.md` | System design document for the prompt rewriting approach |
| `research/ai_model_catalog_march_2026.md` | Complete model catalog with IDs, pricing, capabilities |
| `research_notes_ai_regulation_strategies.md` | Extended regulation research notes |
