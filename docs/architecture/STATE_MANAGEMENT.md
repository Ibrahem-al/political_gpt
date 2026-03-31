# State Management

No external state library is used. The app relies on React hooks + localStorage.

## localStorage Keys

| Key | Type | Default | Used By | Purpose |
|---|---|---|---|---|
| `pgpt-api-keys` | `ApiKeys` object | `{}` | `useApiKeys` hook | Stores all provider API keys: `{ openai?, anthropic?, google?, xai?, openrouter?, deepseek?, mistral? }` |
| `pgpt-model` | `string` | `"gemini-2.5-flash"` | `ChatContainer` | Currently selected model ID |
| `pgpt-rewrite-mode` | `RewriteMode` | `"auto"` | `ChatContainer`, `PreferencesPanel` | Prompt rewrite mode: `"auto"` / `"suggest"` / `"off"` |

## Component State

### ChatContainer (the orchestrator)

| State | Type | Source | Purpose |
|---|---|---|---|
| `selectedModel` | `string` | `useLocalStorage("pgpt-model")` | Which AI model to use |
| `rewriteMode` | `RewriteMode` | `useLocalStorage("pgpt-rewrite-mode")` | How prompt rewriting works |
| `keys` / `hasKey` | `ApiKeys` | `useApiKeys()` | Which provider keys are configured |
| `messages` | `UIMessage[]` | `useChat()` (AI SDK) | Conversation history — in-memory only, not persisted |
| `status` | `ChatStatus` | `useChat()` | `"ready"` / `"submitted"` / `"streaming"` / `"error"` |
| `error` | `Error?` | `useChat()` | Last error from AI provider |
| `inputValue` | `string` | `useState("")` | Current textarea content |
| `suggestions` | `PromptSuggestion[]` | `useState([])` | Active prompt suggestions (suggest mode only) |
| `pendingMessage` | `string` | `useState("")` | Original message when suggestions are shown |

### Derived State

| Value | Derivation | Purpose |
|---|---|---|
| `availableModels` | `FREE_MODELS + BYOK_MODELS.filter(has key)` | Models shown in selector |
| `modelDef` | `getModel(selectedModel)` | Current model's full definition |
| `providerKeyName` | `getProviderKeyName(modelDef.provider)` | Maps provider to key name (e.g., `"gemini"` → `"google"`) |
| `needsKey` | `modelDef.tier === "byok" && !hasKey(providerKeyName)` | Show "Add API key" warning |
| `userApiKey` | `keys[providerKeyName]` | Actual API key string for current model |
| `isLoading` | `status === "submitted" \|\| status === "streaming"` | Disable input, show spinner |
| `transport` | `new DefaultChatTransport({ api, body })` | Memoized — recreated when model/key/mode changes |

## Data Flow: Sending a Message

```
User types → inputValue (useState)
User presses Enter → handleSubmit()
  ├── If suggest mode + political question:
  │     └── Show PromptSuggestions → user picks → sendMessage({ text: rewritten })
  └── Otherwise:
        └── sendMessage({ text: inputValue }) → setInputValue("")
              └── DefaultChatTransport POSTs to /api/chat
                    └── body includes { model, userApiKey, rewriteMode }
                          └── Server rewrites (if auto mode) → streamText()
                                └── Tokens stream back → messages updated → UI renders
```

## Data Flow: Provider Key Resolution

```
modelDef.provider (e.g., "xai")
  └── getProviderKeyName("xai") → "xai"
        └── keys["xai"] → "xai-abc123" (from localStorage)
              └── Sent in request body as userApiKey
                    └── Server uses it in buildModel() to create provider instance
```

The mapping in `getProviderKeyName`:
- `openai` → `"openai"`
- `anthropic` → `"anthropic"`
- `xai` → `"xai"`
- `openrouter` → `"openrouter"`
- `gemini` → `"google"`
- `deepseek` → `"deepseek"`
- `mistral` → `"mistral"`
