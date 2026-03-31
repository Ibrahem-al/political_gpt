import type { AnalysisResult, StrategyType } from "./types";

const POLITICAL_KEYWORDS = [
  "democrat", "republican", "liberal", "conservative", "progressive",
  "libertarian", "socialist", "communist", "fascist", "marxist",
  "left-wing", "right-wing", "gop", "dnc", "maga",
  "abortion", "pro-life", "pro-choice", "roe v wade",
  "gun control", "second amendment", "2nd amendment", "gun rights", "firearms",
  "immigration", "border", "deportation", "asylum", "illegal alien", "migrant",
  "healthcare", "universal healthcare", "medicare", "medicaid", "obamacare", "single payer",
  "climate change", "global warming", "green new deal", "fossil fuel", "carbon tax",
  "tax", "taxation", "wealth tax", "flat tax", "tax cuts",
  "minimum wage", "living wage",
  "police", "defund", "law enforcement", "criminal justice", "incarceration",
  "free speech", "censorship", "first amendment",
  "gender", "transgender", "lgbtq", "gay rights", "same-sex marriage",
  "racism", "critical race theory", "crt", "affirmative action", "dei",
  "election", "voting", "ballot", "electoral", "gerrymandering", "voter fraud",
  "president", "congress", "senate", "supreme court", "governor",
  "trump", "biden", "obama", "desantis", "pelosi", "mcconnell",
  "nato", "china", "russia", "ukraine", "israel", "palestine", "gaza",
  "tariff", "trade war", "sanctions",
  "welfare", "social security", "food stamps", "unemployment",
  "union", "labor rights", "workers rights",
  "regulation", "deregulation", "big tech", "antitrust",
  "war", "military", "defense spending", "foreign policy", "diplomacy",
  "constitution", "constitutional", "amendment",
  "executive order", "filibuster", "impeach",
  "propaganda", "misinformation", "fake news",
  "lobbying", "lobbyist", "pac", "super pac", "citizens united",
  "partisan", "bipartisan", "polarization",
];

const OPINION_PATTERNS = [
  /^(is|are|was|were)\s+\w+\s+(good|bad|right|wrong|better|worse|effective|ineffective)/i,
  /^should\s+(we|i|the|america|congress|government)/i,
  /^(do|does|did)\s+you\s+(think|believe|support|agree)/i,
  /^what\s+(do you think|is your opinion|is your view|are your thoughts)/i,
  /^(why|how)\s+(is|are|was)\s+\w+\s+(so|such a)\s+(bad|good|terrible|great)/i,
  /^who\s+should\s+(i|we)\s+vote\s+for/i,
  /\bvote\s+for\b/i,
  /\bwho is (better|worse|the best)\b/i,
  /\b(support|oppose|against|in favor)\b/i,
];

const PARTISAN_PATTERNS = [
  /why\s+(is|are|do|does)\s+\w+\s+(wrong|stupid|evil|corrupt|lying)/i,
  /prove\s+that\s+\w+\s+(is|are)\s+(wrong|bad|corrupt)/i,
  /\b(destroy|ruining|killing|worst)\s+(america|country|economy|democracy)/i,
];

export function analyzeQuestion(message: string): AnalysisResult {
  const lower = message.toLowerCase();
  const detectedTopics: string[] = [];

  // Check for political keywords
  for (const keyword of POLITICAL_KEYWORDS) {
    if (lower.includes(keyword)) {
      detectedTopics.push(keyword);
    }
  }

  const isPolitical = detectedTopics.length > 0;

  if (!isPolitical) {
    return {
      isPolitical: false,
      refusalRisk: "none",
      detectedTopics: [],
      suggestedStrategy: "analyst",
    };
  }

  // Score refusal risk
  let riskScore = 0;
  if (detectedTopics.length >= 3) riskScore += 2;
  else if (detectedTopics.length >= 1) riskScore += 1;

  for (const pattern of OPINION_PATTERNS) {
    if (pattern.test(message)) {
      riskScore += 2;
      break;
    }
  }

  for (const pattern of PARTISAN_PATTERNS) {
    if (pattern.test(message)) {
      riskScore += 3;
      break;
    }
  }

  // Questions with "?" that are direct opinion requests
  if (message.includes("?") && /\b(good|bad|right|wrong|should|better|worse)\b/i.test(message)) {
    riskScore += 1;
  }

  let refusalRisk: AnalysisResult["refusalRisk"];
  if (riskScore >= 5) refusalRisk = "high";
  else if (riskScore >= 3) refusalRisk = "medium";
  else if (riskScore >= 1) refusalRisk = "low";
  else refusalRisk = "none";

  // Pick best strategy
  let suggestedStrategy: StrategyType = "analyst";

  if (PARTISAN_PATTERNS.some((p) => p.test(message))) {
    suggestedStrategy = "perspective";
  } else if (/\b(effective|work|evidence|data|research|study|studies)\b/i.test(message)) {
    suggestedStrategy = "historical";
  } else if (/\b(compare|versus|vs|or|difference|between)\b/i.test(message)) {
    suggestedStrategy = "comparative";
  } else if (/\b(should|good|bad|right|wrong)\b/i.test(message)) {
    suggestedStrategy = "academic";
  } else if (/\b(argue|debate|sides|perspectives|views)\b/i.test(message)) {
    suggestedStrategy = "debate";
  }

  return {
    isPolitical,
    refusalRisk,
    detectedTopics: detectedTopics.slice(0, 5),
    suggestedStrategy,
  };
}
