"use client";

import { useApiKeys } from "@/hooks/useApiKeys";
import { ApiKeyInput } from "./ApiKeyInput";

const providers = [
  {
    id: "google" as const,
    name: "Google Gemini",
    description:
      "Your own key for Gemini 2.5 Flash, Flash Lite, and Pro — free tier available from Google AI Studio",
    placeholder: "AIza...",
    docsUrl: "https://aistudio.google.com/apikey",
  },
  {
    id: "openai" as const,
    name: "OpenAI",
    description:
      "Unlocks GPT-5.4, GPT-4.1, o3, o4-mini, and all OpenAI models",
    placeholder: "sk-...",
    docsUrl: "https://platform.openai.com/api-keys",
  },
  {
    id: "anthropic" as const,
    name: "Anthropic",
    description:
      "Unlocks Claude Opus 4.6, Sonnet 4.6, Haiku 4.5, and all Claude models",
    placeholder: "sk-ant-...",
    docsUrl: "https://console.anthropic.com/settings/keys",
  },
  {
    id: "xai" as const,
    name: "xAI (Grok)",
    description:
      "Unlocks Grok 4.20, Grok 4.1 Fast, and all xAI models — 2M context",
    placeholder: "xai-...",
    docsUrl: "https://console.x.ai/",
  },
  {
    id: "deepseek" as const,
    name: "DeepSeek",
    description:
      "Unlocks DeepSeek V3.2 Chat & Reasoner — incredibly cheap ($0.28/MTok)",
    placeholder: "sk-...",
    docsUrl: "https://platform.deepseek.com/api_keys",
  },
  {
    id: "mistral" as const,
    name: "Mistral",
    description:
      "Unlocks Mistral Small 4, Mistral Large 3, and Magistral reasoning models",
    placeholder: "...",
    docsUrl: "https://console.mistral.ai/api-keys",
  },
  {
    id: "openrouter" as const,
    name: "OpenRouter",
    description:
      "Access 200+ models through a single key — some models are free without a key",
    placeholder: "sk-or-...",
    docsUrl: "https://openrouter.ai/keys",
  },
];

export function ApiKeyManager() {
  const { keys, setKey, removeKey } = useApiKeys();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-[15px] font-semibold mb-1">API Keys</h2>
        <p className="text-[13px] text-muted-foreground">
          Add your own API keys to unlock premium models. Keys are stored in
          your browser&apos;s localStorage and never sent to our servers for
          storage.
        </p>
      </div>

      <div className="space-y-3">
        {providers.map((provider) => (
          <ApiKeyInput
            key={provider.id}
            name={provider.name}
            description={provider.description}
            placeholder={provider.placeholder}
            docsUrl={provider.docsUrl}
            value={keys[provider.id] || ""}
            onChange={(value) => setKey(provider.id, value)}
            onRemove={() => removeKey(provider.id)}
          />
        ))}
      </div>
    </div>
  );
}
