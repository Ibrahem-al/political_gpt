import type { ModelDefinition } from "./types";

// ============================================================================
// FREE MODELS — Work instantly, no API key needed
// ============================================================================

export const FREE_MODELS: ModelDefinition[] = [
  // --- Google Gemini (free tier via developer key) ---
  {
    id: "gemini-2.5-flash",
    name: "Gemini 2.5 Flash",
    provider: "gemini",
    tier: "free",
    category: "fast",
    description: "Google's best price-performance model — fast & capable",
  },
  {
    id: "gemini-2.5-flash-lite",
    name: "Gemini 2.5 Flash Lite",
    provider: "gemini",
    tier: "free",
    category: "budget",
    description: "Fastest, most budget-friendly Gemini model",
  },
  {
    id: "gemini-2.5-pro",
    name: "Gemini 2.5 Pro",
    provider: "gemini",
    tier: "free",
    category: "flagship",
    description: "Google's most advanced stable production model",
  },

  // --- OpenRouter free models (community-subsidized) ---
  {
    id: "qwen/qwen3.6-plus-preview:free",
    name: "Qwen 3.6 Plus",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "Alibaba's latest — 1M context, chain-of-thought reasoning",
  },
  {
    id: "anthropic/claude-4.6-sonnet-20260217:free",
    name: "Claude 4.6 Sonnet",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "Anthropic's balanced model — free via OpenRouter",
  },
  {
    id: "anthropic/claude-4.6-opus-20260205:free",
    name: "Claude 4.6 Opus",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "Anthropic's most intelligent model — free via OpenRouter",
  },
  {
    id: "openai/gpt-4o-mini:free",
    name: "GPT-4o Mini",
    provider: "openrouter",
    tier: "free",
    category: "budget",
    description: "OpenAI's efficient model — free via OpenRouter",
  },
  {
    id: "x-ai/grok-4.1-fast:free",
    name: "Grok 4.1 Fast",
    provider: "openrouter",
    tier: "free",
    category: "fast",
    description: "xAI's fast model — free via OpenRouter",
  },
  {
    id: "deepseek/deepseek-v3.2-20251201:free",
    name: "DeepSeek V3.2",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "DeepSeek's powerful general chat model — free via OpenRouter",
  },
  {
    id: "google/gemini-2.5-flash:free",
    name: "Gemini 2.5 Flash (OR)",
    provider: "openrouter",
    tier: "free",
    category: "fast",
    description: "Google's Flash model via OpenRouter's free tier",
  },
  {
    id: "nvidia/nemotron-3-super-120b-a12b:free",
    name: "NVIDIA Nemotron 3 Super",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "262K context, hybrid Mamba-Transformer architecture",
  },
  {
    id: "qwen/qwen3-coder:free",
    name: "Qwen3 Coder 480B",
    provider: "openrouter",
    tier: "free",
    category: "flagship",
    description: "262K context, strongest free coding & reasoning model",
  },
  {
    id: "openai/gpt-oss-120b:free",
    name: "GPT-OSS 120B",
    provider: "openrouter",
    tier: "free",
    category: "open-source",
    description: "OpenAI's open-source 120B model",
  },
  {
    id: "meta-llama/llama-3.3-70b-instruct:free",
    name: "Llama 3.3 70B",
    provider: "openrouter",
    tier: "free",
    category: "open-source",
    description: "Meta's 70B instruct model",
  },
  {
    id: "nousresearch/hermes-3-llama-3.1-405b:free",
    name: "Hermes 3 405B",
    provider: "openrouter",
    tier: "free",
    category: "open-source",
    description: "NousResearch fine-tune of Llama 3.1 405B",
  },
  {
    id: "stepfun/step-3.5-flash:free",
    name: "Step 3.5 Flash",
    provider: "openrouter",
    tier: "free",
    category: "fast",
    description: "256K context, MoE 196B (11B active) — very fast",
  },
  {
    id: "google/gemma-3-27b-it:free",
    name: "Gemma 3 27B",
    provider: "openrouter",
    tier: "free",
    category: "open-source",
    description: "Google's open-weight 27B model",
  },
  {
    id: "cognitivecomputations/dolphin-mistral-24b-venice-edition:free",
    name: "Dolphin Mistral 24B",
    provider: "openrouter",
    tier: "free",
    category: "open-source",
    description: "Uncensored Mistral fine-tune — minimal refusals",
  },
];

// ============================================================================
// BYOK MODELS — Require user's own API key
// ============================================================================

export const BYOK_MODELS: ModelDefinition[] = [
  // --- OpenAI ---
  {
    id: "gpt-5.4",
    name: "GPT-5.4",
    provider: "openai",
    tier: "byok",
    category: "flagship",
    description: "OpenAI's best — agentic, coding, professional workflows",
  },
  {
    id: "gpt-5.4-mini",
    name: "GPT-5.4 Mini",
    provider: "openai",
    tier: "byok",
    category: "fast",
    description: "Strong mini for coding, computer use, sub-agents",
  },
  {
    id: "gpt-5.4-nano",
    name: "GPT-5.4 Nano",
    provider: "openai",
    tier: "byok",
    category: "budget",
    description: "Cheapest GPT-5.4-class — $0.20/MTok input",
  },
  {
    id: "gpt-4.1",
    name: "GPT-4.1",
    provider: "openai",
    tier: "byok",
    category: "flagship",
    description: "1M context, strong instruction following & tool calling",
  },
  {
    id: "gpt-4.1-mini",
    name: "GPT-4.1 Mini",
    provider: "openai",
    tier: "byok",
    category: "fast",
    description: "Efficient mid-tier with 1M context — $0.40/MTok input",
  },
  {
    id: "gpt-4.1-nano",
    name: "GPT-4.1 Nano",
    provider: "openai",
    tier: "byok",
    category: "budget",
    description: "Cheapest 1M-context model — $0.10/MTok input",
  },
  {
    id: "o3",
    name: "o3",
    provider: "openai",
    tier: "byok",
    category: "reasoning",
    description: "Frontier reasoning for math, science, and coding",
  },
  {
    id: "o3-mini",
    name: "o3 Mini",
    provider: "openai",
    tier: "byok",
    category: "reasoning",
    description: "Small reasoning model for STEM tasks",
  },
  {
    id: "o4-mini",
    name: "o4 Mini",
    provider: "openai",
    tier: "byok",
    category: "reasoning",
    description: "Latest lightweight reasoning, high throughput",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    provider: "openai",
    tier: "byok",
    category: "flagship",
    description: "Legacy flagship (retiring mid-2026) — still widely used",
  },

  // --- Anthropic Claude ---
  {
    id: "claude-opus-4-6",
    name: "Claude Opus 4.6",
    provider: "anthropic",
    tier: "byok",
    category: "flagship",
    description: "Most intelligent — 1M context, 128K output, agents & coding",
  },
  {
    id: "claude-sonnet-4-6",
    name: "Claude Sonnet 4.6",
    provider: "anthropic",
    tier: "byok",
    category: "flagship",
    description: "Best balance of speed & intelligence — 1M context",
  },
  {
    id: "claude-haiku-4-5-20251001",
    name: "Claude Haiku 4.5",
    provider: "anthropic",
    tier: "byok",
    category: "fast",
    description: "Fastest Claude — near-frontier, cost-efficient",
  },
  {
    id: "claude-sonnet-4-5-20250929",
    name: "Claude Sonnet 4.5",
    provider: "anthropic",
    tier: "byok",
    category: "flagship",
    description: "Previous Sonnet generation — still excellent",
  },

  // --- xAI Grok ---
  {
    id: "grok-4.20-0309-reasoning",
    name: "Grok 4.20 Reasoning",
    provider: "xai",
    tier: "byok",
    category: "reasoning",
    description: "Newest Grok flagship with reasoning — 2M context",
  },
  {
    id: "grok-4.20-0309-non-reasoning",
    name: "Grok 4.20",
    provider: "xai",
    tier: "byok",
    category: "flagship",
    description: "Newest Grok flagship — 2M context, fast responses",
  },
  {
    id: "grok-4-1-fast-reasoning",
    name: "Grok 4.1 Fast Reasoning",
    provider: "xai",
    tier: "byok",
    category: "reasoning",
    description: "Fast + reasoning, excellent value — $0.20/MTok input",
  },
  {
    id: "grok-4-1-fast-non-reasoning",
    name: "Grok 4.1 Fast",
    provider: "xai",
    tier: "byok",
    category: "fast",
    description: "Fastest Grok — instant responses, 2M context",
  },

  // --- DeepSeek ---
  {
    id: "deepseek-chat",
    name: "DeepSeek V3.2 Chat",
    provider: "deepseek",
    tier: "byok",
    category: "flagship",
    description: "128K context — incredibly cheap at $0.28/MTok input",
  },
  {
    id: "deepseek-reasoner",
    name: "DeepSeek V3.2 Reasoner",
    provider: "deepseek",
    tier: "byok",
    category: "reasoning",
    description: "Thinking mode, 64K output — same cheap pricing",
  },

  // --- Mistral ---
  {
    id: "mistral-small-4-0-26-03",
    name: "Mistral Small 4",
    provider: "mistral",
    tier: "byok",
    category: "fast",
    description: "Newest — hybrid instruct + reasoning + coding, 119B params",
  },
  {
    id: "mistral-large-3-25-12",
    name: "Mistral Large 3",
    provider: "mistral",
    tier: "byok",
    category: "flagship",
    description: "Open-weight, general-purpose multimodal flagship",
  },
  {
    id: "magistral-medium-1-2-25-09",
    name: "Magistral Medium 1.2",
    provider: "mistral",
    tier: "byok",
    category: "reasoning",
    description: "Frontier-class multimodal reasoning model",
  },
];

// ============================================================================
// Combined + helpers
// ============================================================================

export const ALL_MODELS = [...FREE_MODELS, ...BYOK_MODELS];

export function getModel(modelId: string): ModelDefinition | undefined {
  return ALL_MODELS.find((m) => m.id === modelId);
}

export function getProviderKeyName(
  provider: string
): string | undefined {
  const map: Record<string, string> = {
    openai: "openai",
    anthropic: "anthropic",
    xai: "xai",
    openrouter: "openrouter",
    gemini: "google",
    deepseek: "deepseek",
    mistral: "mistral",
  };
  return map[provider];
}
