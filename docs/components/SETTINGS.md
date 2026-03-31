# Settings Components

**Directory:** `src/components/settings/`

## Settings Page (`src/app/settings/page.tsx`)

Contains two panels:
1. `PreferencesPanel` — Prompt rewrite mode toggle
2. `ApiKeyManager` — API key management for all 7 providers

## PreferencesPanel

**File:** `PreferencesPanel.tsx`

Three radio-style buttons for rewrite mode:
- **Auto-rewrite** (default) — silently rewrites political questions server-side
- **Suggest alternatives** — shows 3 rewritten options for user to choose
- **Off** — sends questions as-is, only applies the base analyst system prompt

Persists to `localStorage` key `pgpt-rewrite-mode`.

## ApiKeyManager

**File:** `ApiKeyManager.tsx`

Renders an `ApiKeyInput` for each provider. Provider list (in order shown):

| ID | Name | Placeholder | Docs URL |
|---|---|---|---|
| `openai` | OpenAI | `sk-...` | `platform.openai.com/api-keys` |
| `anthropic` | Anthropic | `sk-ant-...` | `console.anthropic.com/settings/keys` |
| `xai` | xAI (Grok) | `xai-...` | `console.x.ai/` |
| `deepseek` | DeepSeek | `sk-...` | `platform.deepseek.com/api_keys` |
| `mistral` | Mistral | `...` | `console.mistral.ai/api-keys` |
| `openrouter` | OpenRouter | `sk-or-...` | `openrouter.ai/keys` |

## ApiKeyInput

**File:** `ApiKeyInput.tsx`
**Props:** `name, description, placeholder, docsUrl, value, onChange, onRemove`

Two modes:
1. **No key set** — shows text input with placeholder
2. **Key set** — shows masked key (`sk-abc12••••••••••••••••`), with buttons:
   - Eye/EyeOff — toggle key visibility
   - Edit — switch back to input mode
   - Trash — remove the key

Features:
- External "Get key" link opens provider's key management page
- Green dot indicator when a key is set
- All keys stored in localStorage via `useApiKeys` hook
