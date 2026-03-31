import { analyzeQuestion } from "./analyzer";
import { applyStrategy, generateSuggestions } from "./strategies";
import { BASE_SYSTEM_PROMPT, STRATEGY_PROMPTS } from "./system-prompts";
import type { RewriteResult, PromptSuggestion, RewriteMode } from "./types";

export { analyzeQuestion } from "./analyzer";
export { generateSuggestions } from "./strategies";
export type { RewriteMode, PromptSuggestion, AnalysisResult, RewriteResult } from "./types";

export function rewritePrompt(message: string): RewriteResult {
  const analysis = analyzeQuestion(message);

  if (!analysis.isPolitical || analysis.refusalRisk === "none") {
    return {
      original: message,
      rewritten: message,
      strategy: "analyst",
      systemPrompt: BASE_SYSTEM_PROMPT,
    };
  }

  const strategy = analysis.suggestedStrategy;
  const rewritten = applyStrategy(strategy, message);
  const strategyPrompt = STRATEGY_PROMPTS[strategy] || "";

  return {
    original: message,
    rewritten,
    strategy,
    systemPrompt: `${BASE_SYSTEM_PROMPT}\n\n${strategyPrompt}`,
  };
}

export function getSuggestions(message: string): PromptSuggestion[] {
  const analysis = analyzeQuestion(message);

  if (!analysis.isPolitical || analysis.refusalRisk === "none") {
    return [];
  }

  return generateSuggestions(message);
}

export function getSystemPrompt(strategy?: string): string {
  if (!strategy || !STRATEGY_PROMPTS[strategy]) {
    return BASE_SYSTEM_PROMPT;
  }
  return `${BASE_SYSTEM_PROMPT}\n\n${STRATEGY_PROMPTS[strategy]}`;
}
