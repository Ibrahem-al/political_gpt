export type StrategyType =
  | "academic"
  | "perspective"
  | "comparative"
  | "historical"
  | "debate"
  | "analyst";

export type RefusalRisk = "none" | "low" | "medium" | "high";

export type RewriteMode = "auto" | "suggest" | "off";

export interface AnalysisResult {
  isPolitical: boolean;
  refusalRisk: RefusalRisk;
  detectedTopics: string[];
  suggestedStrategy: StrategyType;
}

export interface RewriteResult {
  original: string;
  rewritten: string;
  strategy: StrategyType;
  systemPrompt: string;
}

export interface PromptSuggestion {
  label: string;
  strategy: StrategyType;
  rewritten: string;
}
