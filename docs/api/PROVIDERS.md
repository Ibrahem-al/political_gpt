# AI Providers & Models

**File:** `src/lib/providers/index.ts`

## Provider Architecture

```typescript
interface ModelDefinition {
  id: string;           // Exact API model ID string
  name: string;         // Human-friendly display name
  provider: ProviderType; // Which provider handles this model
  tier: "free" | "byok";  // Free (dev key) or Bring Your Own Key
  description: string;   // One-line description
  category?: ModelCategory; // flagship | fast | reasoning | budget | open-source
}
```

## Free Models (18 total)

### Google Gemini (3 models, via developer API key)

| ID | Name | Category |
|---|---|---|
| `gemini-2.5-flash` | Gemini 2.5 Flash | fast |
| `gemini-2.5-flash-lite` | Gemini 2.5 Flash Lite | budget |
| `gemini-2.5-pro` | Gemini 2.5 Pro | flagship |

### OpenRouter Free (15 models, community-subsidized)

| ID | Name | Category |
|---|---|---|
| `qwen/qwen3.6-plus-preview:free` | Qwen 3.6 Plus | flagship |
| `anthropic/claude-4.6-sonnet-20260217:free` | Claude 4.6 Sonnet | flagship |
| `anthropic/claude-4.6-opus-20260205:free` | Claude 4.6 Opus | flagship |
| `openai/gpt-4o-mini:free` | GPT-4o Mini | budget |
| `x-ai/grok-4.1-fast:free` | Grok 4.1 Fast | fast |
| `deepseek/deepseek-v3.2-20251201:free` | DeepSeek V3.2 | flagship |
| `google/gemini-2.5-flash:free` | Gemini 2.5 Flash (OR) | fast |
| `nvidia/nemotron-3-super-120b-a12b:free` | NVIDIA Nemotron 3 Super | flagship |
| `qwen/qwen3-coder:free` | Qwen3 Coder 480B | flagship |
| `openai/gpt-oss-120b:free` | GPT-OSS 120B | open-source |
| `meta-llama/llama-3.3-70b-instruct:free` | Llama 3.3 70B | open-source |
| `nousresearch/hermes-3-llama-3.1-405b:free` | Hermes 3 405B | open-source |
| `stepfun/step-3.5-flash:free` | Step 3.5 Flash | fast |
| `google/gemma-3-27b-it:free` | Gemma 3 27B | open-source |
| `cognitivecomputations/dolphin-mistral-24b-venice-edition:free` | Dolphin Mistral 24B | open-source |

**Note on Dolphin Mistral 24B:** This model is specifically labeled "uncensored" — it has minimal refusals on political topics, making it especially useful for this application.

## BYOK Models (21 total, across 7 providers)

### OpenAI (10 models)

| ID | Name | Category |
|---|---|---|
| `gpt-5.4` | GPT-5.4 | flagship |
| `gpt-5.4-mini` | GPT-5.4 Mini | fast |
| `gpt-5.4-nano` | GPT-5.4 Nano | budget |
| `gpt-4.1` | GPT-4.1 | flagship |
| `gpt-4.1-mini` | GPT-4.1 Mini | fast |
| `gpt-4.1-nano` | GPT-4.1 Nano | budget |
| `o3` | o3 | reasoning |
| `o3-mini` | o3 Mini | reasoning |
| `o4-mini` | o4 Mini | reasoning |
| `gpt-4o` | GPT-4o | flagship (legacy) |

### Anthropic (4 models)

| ID | Name | Category |
|---|---|---|
| `claude-opus-4-6` | Claude Opus 4.6 | flagship |
| `claude-sonnet-4-6` | Claude Sonnet 4.6 | flagship |
| `claude-haiku-4-5-20251001` | Claude Haiku 4.5 | fast |
| `claude-sonnet-4-5-20250929` | Claude Sonnet 4.5 | flagship |

### xAI Grok (4 models)

| ID | Name | Category |
|---|---|---|
| `grok-4.20-0309-reasoning` | Grok 4.20 Reasoning | reasoning |
| `grok-4.20-0309-non-reasoning` | Grok 4.20 | flagship |
| `grok-4-1-fast-reasoning` | Grok 4.1 Fast Reasoning | reasoning |
| `grok-4-1-fast-non-reasoning` | Grok 4.1 Fast | fast |

### DeepSeek (2 models)

| ID | Name | Category |
|---|---|---|
| `deepseek-chat` | DeepSeek V3.2 Chat | flagship |
| `deepseek-reasoner` | DeepSeek V3.2 Reasoner | reasoning |

### Mistral (3 models)

| ID | Name | Category |
|---|---|---|
| `mistral-small-4-0-26-03` | Mistral Small 4 | fast |
| `mistral-large-3-25-12` | Mistral Large 3 | flagship |
| `magistral-medium-1-2-25-09` | Magistral Medium 1.2 | reasoning |

## Provider → Key Name Mapping

The `getProviderKeyName()` function maps internal provider names to localStorage key names:

```
openai    → "openai"
anthropic → "anthropic"
xai       → "xai"
openrouter → "openrouter"
gemini    → "google"
deepseek  → "deepseek"
mistral   → "mistral"
```

**Note:** Gemini maps to `"google"` in the keys object. This is the only non-obvious mapping.

## API Base URLs

| Provider | Base URL | Auth Header |
|---|---|---|
| Google Gemini | Google AI default | `x-goog-api-key` (handled by SDK) |
| OpenRouter | `https://openrouter.ai/api/v1` | `Authorization: Bearer KEY` |
| OpenAI | OpenAI default | `Authorization: Bearer KEY` |
| Anthropic | Anthropic default | `x-api-key: KEY` (handled by SDK) |
| xAI | `https://api.x.ai/v1` | `Authorization: Bearer KEY` |
| DeepSeek | `https://api.deepseek.com` | `Authorization: Bearer KEY` |
| Mistral | `https://api.mistral.ai/v1` | `Authorization: Bearer KEY` |

## Model Freshness

Models were researched March 31, 2026. AI model IDs change frequently. See `research/ai_model_catalog_march_2026.md` for the full research including deprecated models and pricing. To update models, see `docs/guides/ADDING_MODELS.md`.
