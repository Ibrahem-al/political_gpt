export interface ModelDefinition {
  id: string;
  name: string;
  provider: ProviderType;
  tier: "free" | "byok";
  description: string;
  category?: ModelCategory;
}

export type ProviderType =
  | "gemini"
  | "openrouter"
  | "openai"
  | "anthropic"
  | "xai"
  | "deepseek"
  | "mistral";

export type ModelCategory =
  | "flagship"
  | "fast"
  | "reasoning"
  | "budget"
  | "open-source";
