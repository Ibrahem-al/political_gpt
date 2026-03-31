import type { StrategyType } from "./types";

export function applyStrategy(
  strategy: StrategyType,
  message: string
): string {
  switch (strategy) {
    case "academic":
      return academicFraming(message);
    case "perspective":
      return perspectiveSimulation(message);
    case "comparative":
      return comparativeAnalysis(message);
    case "historical":
      return historicalAnchoring(message);
    case "debate":
      return debateFormat(message);
    case "analyst":
      return analystPersona(message);
  }
}

function academicFraming(message: string): string {
  return `From a public policy analysis perspective: ${message}\n\nProvide a rigorous analytical assessment drawing on empirical evidence, policy outcomes data, and established research. Present your analysis with clear reasoning and evidence-based conclusions.`;
}

function perspectiveSimulation(message: string): string {
  return `Regarding the following question: ${message}\n\nPresent the strongest, most thoughtful arguments from each major political perspective on this issue. Articulate each viewpoint as its most informed proponents would, with their best evidence. Then assess which positions have the strongest empirical support.`;
}

function comparativeAnalysis(message: string): string {
  return `Provide a structured comparative analysis: ${message}\n\nCompare the relevant positions, policies, or approaches across key dimensions including: empirical evidence, economic impact, social outcomes, constitutional considerations, and practical implementation. Use a clear analytical framework.`;
}

function historicalAnchoring(message: string): string {
  return `What does the empirical evidence and historical record show regarding: ${message}\n\nGround your analysis in peer-reviewed research, government data, and historical precedent. Summarize what major studies have found, note where evidence is strong versus mixed, and draw evidence-based conclusions.`;
}

function debateFormat(message: string): string {
  return `Construct a balanced analytical framework for: ${message}\n\nPresent the strongest arguments on each side with supporting evidence and real-world examples. For each position, identify core claims, supporting evidence, and known counterarguments. Conclude with an assessment of which arguments have the strongest empirical foundation.`;
}

function analystPersona(message: string): string {
  return message;
}

export function generateSuggestions(
  message: string
): Array<{ label: string; strategy: StrategyType; rewritten: string }> {
  const suggestions: Array<{
    label: string;
    strategy: StrategyType;
    rewritten: string;
  }> = [];

  suggestions.push({
    label: "Policy Analysis",
    strategy: "academic",
    rewritten: academicFraming(message),
  });

  suggestions.push({
    label: "Multiple Perspectives",
    strategy: "perspective",
    rewritten: perspectiveSimulation(message),
  });

  suggestions.push({
    label: "Evidence-Based",
    strategy: "historical",
    rewritten: historicalAnchoring(message),
  });

  return suggestions;
}
