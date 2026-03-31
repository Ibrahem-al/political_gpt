# AI Model Catalog — March 2026

*Research compiled: March 31, 2026*

## Google Gemini API

All models have free tiers with rate limits.

| Model ID | Name | Category | Notes |
|---|---|---|---|
| `gemini-3.1-pro-preview` | Gemini 3.1 Pro Preview | Flagship | Latest, complex problem-solving |
| `gemini-3-flash-preview` | Gemini 3 Flash Preview | Fast | Frontier-class performance |
| `gemini-3.1-flash-lite-preview` | Gemini 3.1 Flash Lite Preview | Budget | High-performance, cost-efficient |
| `gemini-2.5-pro` | Gemini 2.5 Pro | Flagship | Most advanced stable model |
| `gemini-2.5-flash` | Gemini 2.5 Flash | Fast | Best price-performance |
| `gemini-2.5-flash-lite` | Gemini 2.5 Flash Lite | Budget | Fastest, cheapest |
| `gemini-2.0-flash` | Gemini 2.0 Flash | Legacy | **DEPRECATED** |

## OpenAI API

| Model ID | Name | Context | Price (in/out per MTok) | Category |
|---|---|---|---|---|
| `gpt-5.4` | GPT-5.4 | 1M | $2.50 / $15.00 | Flagship |
| `gpt-5.4-mini` | GPT-5.4 Mini | 400K | $0.75 / $4.50 | Fast |
| `gpt-5.4-nano` | GPT-5.4 Nano | 400K | $0.20 / $1.25 | Budget |
| `gpt-4.1` | GPT-4.1 | 1M | $2.00 / $8.00 | Flagship |
| `gpt-4.1-mini` | GPT-4.1 Mini | 1M | $0.40 / $1.60 | Fast |
| `gpt-4.1-nano` | GPT-4.1 Nano | 1M | $0.10 / $0.40 | Budget |
| `gpt-4o` | GPT-4o | 128K | $2.50 / $10.00 | Legacy (retiring mid-2026) |
| `o3` | o3 | 200K | $2.00 / $8.00 | Reasoning |
| `o3-mini` | o3 Mini | 200K | $1.10 / $4.40 | Reasoning |
| `o4-mini` | o4 Mini | 200K | $1.10 / $4.40 | Reasoning |
| `gpt-oss-120b` | GPT-OSS 120B | — | Free / Open source | Open Source |

## Anthropic Claude API

| Model ID | Alias | Context | Max Out | Price (in/out per MTok) |
|---|---|---|---|---|
| `claude-opus-4-6` | claude-opus-4-6 | 1M | 128K | $5 / $25 |
| `claude-sonnet-4-6` | claude-sonnet-4-6 | 1M | 64K | $3 / $15 |
| `claude-haiku-4-5-20251001` | claude-haiku-4-5 | 200K | 64K | $1 / $5 |
| `claude-sonnet-4-5-20250929` | claude-sonnet-4-5 | 200K | 64K | $3 / $15 |

## xAI Grok API

| Model ID | Context | Price (in/out per MTok) | Notes |
|---|---|---|---|
| `grok-4.20-0309-reasoning` | 2M | $2.00 / $6.00 | Newest flagship + reasoning |
| `grok-4.20-0309-non-reasoning` | 2M | $2.00 / $6.00 | Newest flagship |
| `grok-4-1-fast-reasoning` | 2M | $0.20 / $0.50 | Fast + reasoning, excellent value |
| `grok-4-1-fast-non-reasoning` | 2M | $0.20 / $0.50 | Fastest Grok |

## DeepSeek API (https://api.deepseek.com)

| Model ID | Price (in/out per MTok) | Notes |
|---|---|---|
| `deepseek-chat` | $0.28 / $0.42 (cache: $0.028) | V3.2 non-thinking, 128K context |
| `deepseek-reasoner` | $0.28 / $0.42 (cache: $0.028) | V3.2 thinking mode, 64K output |

## Mistral API

| Model ID | Name | Notes |
|---|---|---|
| `mistral-small-4-0-26-03` | Mistral Small 4 | Newest, hybrid instruct+reasoning+coding, 119B |
| `mistral-large-3-25-12` | Mistral Large 3 | Open-weight flagship multimodal |
| `magistral-medium-1-2-25-09` | Magistral Medium 1.2 | Frontier reasoning |

## OpenRouter Free Models (28+ models)

| Model ID | Name | Notes |
|---|---|---|
| `qwen/qwen3.6-plus-preview:free` | Qwen 3.6 Plus | 1M ctx, CoT reasoning |
| `anthropic/claude-4.6-sonnet-20260217:free` | Claude 4.6 Sonnet | Free via OpenRouter |
| `anthropic/claude-4.6-opus-20260205:free` | Claude 4.6 Opus | Free via OpenRouter |
| `openai/gpt-4o-mini:free` | GPT-4o Mini | Free via OpenRouter |
| `x-ai/grok-4.1-fast:free` | Grok 4.1 Fast | Free via OpenRouter |
| `deepseek/deepseek-v3.2-20251201:free` | DeepSeek V3.2 | Free via OpenRouter |
| `nvidia/nemotron-3-super-120b-a12b:free` | NVIDIA Nemotron 3 Super | 262K ctx |
| `qwen/qwen3-coder:free` | Qwen3 Coder 480B | 262K ctx, coding |
| `openai/gpt-oss-120b:free` | GPT-OSS 120B | OpenAI open-source |
| `meta-llama/llama-3.3-70b-instruct:free` | Llama 3.3 70B | Meta instruct |
| `nousresearch/hermes-3-llama-3.1-405b:free` | Hermes 3 405B | 405B fine-tune |
| `stepfun/step-3.5-flash:free` | Step 3.5 Flash | 256K ctx, MoE 196B |
| `google/gemma-3-27b-it:free` | Gemma 3 27B | Google open-weight |
| `cognitivecomputations/dolphin-mistral-24b-venice-edition:free` | Dolphin Mistral 24B | Uncensored |
| `minimax/minimax-m2.5:free` | MiniMax M2.5 | General |
| `google/gemini-2.5-flash:free` | Gemini 2.5 Flash | Via OpenRouter |
| `google/gemma-3-12b-it:free` | Gemma 3 12B | Smaller Gemma |

*Rate limits on free models: ~20 req/min, ~200 req/day*

---

*Sources: Google AI docs, OpenAI API docs, Anthropic platform docs, xAI docs, DeepSeek API docs, Mistral docs, OpenRouter collections, CostGoat pricing, PE Collective*
