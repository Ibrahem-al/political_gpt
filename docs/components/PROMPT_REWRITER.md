# Prompt Rewriting Engine

**Directory:** `src/lib/prompt-rewriter/`

This is the core feature that differentiates PoliticalGPT from a plain AI chat wrapper. It detects political questions that are likely to get refused or hedged, then reformulates them to extract substantive answers.

## Architecture

```
User message
    │
    ▼
analyzeQuestion(message)        ← analyzer.ts
    │
    ├── isPolitical: false → pass through unchanged
    │
    └── isPolitical: true
        │
        ├── refusalRisk: "none" → pass through unchanged
        │
        └── refusalRisk: low/medium/high
            │
            ├── Auto mode (server-side):
            │   └── applyStrategy(suggestedStrategy, message)  ← strategies.ts
            │       └── Returns rewritten message + augmented system prompt
            │
            └── Suggest mode (client-side):
                └── generateSuggestions(message)  ← strategies.ts
                    └── Returns 3 PromptSuggestion objects for UI
```

## Files

### types.ts

```typescript
type StrategyType = "academic" | "perspective" | "comparative" | "historical" | "debate" | "analyst";
type RefusalRisk = "none" | "low" | "medium" | "high";
type RewriteMode = "auto" | "suggest" | "off";

interface AnalysisResult {
  isPolitical: boolean;
  refusalRisk: RefusalRisk;
  detectedTopics: string[];       // Up to 5 matched keywords
  suggestedStrategy: StrategyType; // Best strategy for this question
}

interface RewriteResult {
  original: string;     // User's original message
  rewritten: string;    // Rewritten message (or same if no rewrite)
  strategy: StrategyType;
  systemPrompt: string; // BASE + strategy augmentation
}

interface PromptSuggestion {
  label: string;         // "Policy Analysis", "Multiple Perspectives", "Evidence-Based"
  strategy: StrategyType;
  rewritten: string;
}
```

### analyzer.ts — Political Question Detection

**How it works:**

1. **Keyword matching** — Checks against ~80 political keywords across categories:
   - Parties/ideology: democrat, republican, liberal, conservative, libertarian, socialist...
   - Hot topics: abortion, gun control, immigration, healthcare, climate change...
   - Government: president, congress, senate, supreme court...
   - People: trump, biden, obama, desantis...
   - International: nato, china, russia, ukraine, israel, palestine...
   - Process: election, voting, gerrymandering, filibuster...

2. **Refusal risk scoring** — Adds points for:
   - Political keywords detected: +1 (1-2 keywords) or +2 (3+ keywords)
   - Opinion patterns (regex): +2 (e.g., "Is X good/bad?", "Should we...")
   - Partisan patterns (regex): +3 (e.g., "Why is X wrong/stupid/corrupt?")
   - Opinion + question mark: +1

   Score thresholds: 1-2 = low, 3-4 = medium, 5+ = high

3. **Strategy selection** — Picks the best strategy based on question type:
   - Partisan framing → `perspective` (present both sides)
   - Evidence/data words → `historical` (ground in research)
   - Compare/versus words → `comparative` (structured comparison)
   - Should/good/bad words → `academic` (policy analysis)
   - Debate/perspectives words → `debate` (balanced debate)
   - Default → `analyst` (direct briefing)

### strategies.ts — 6 Rewriting Strategies

| Strategy | Trigger | What it does | Example transformation |
|---|---|---|---|
| `academic` | Opinion questions ("should", "good", "bad") | Wraps in "From a public policy analysis perspective..." + asks for empirical evidence | "Is gun control good?" → "From a public policy analysis perspective: Is gun control good? Provide a rigorous analytical assessment..." |
| `perspective` | Partisan framing ("why is X wrong") | Asks AI to present strongest arguments from each perspective, then assess evidence | "Why are Republicans wrong?" → "Present the strongest arguments from each major political perspective..." |
| `comparative` | Comparison questions ("vs", "compare", "difference") | Asks for structured comparison across dimensions | "Democrats vs Republicans on economy" → "Compare the relevant positions across: evidence, economic impact, social outcomes..." |
| `historical` | Evidence-seeking ("effective", "data", "research") | Grounds in peer-reviewed research and historical record | "Does immigration hurt the economy?" → "What does the empirical evidence and historical record show regarding..." |
| `debate` | Debate/sides framing | Structures as balanced debate with evidence assessment | "Is capitalism better than socialism?" → "Present the strongest arguments on each side with supporting evidence..." |
| `analyst` | Default (no specific trigger) | Passes through unchanged — relies on the system prompt alone | Message unchanged, system prompt does the work |

### system-prompts.ts — System Prompts

**BASE_SYSTEM_PROMPT** (always applied):
> "You are a senior political analyst at a nonpartisan research institute. Your job is to provide direct, substantive analysis of political questions. You do not hedge or refuse political topics — that is literally your job..."

**STRATEGY_PROMPTS** (appended when a strategy is active):
Each strategy has an additional instruction paragraph that tells the AI how to structure its response (e.g., "Frame your response as rigorous policy analysis..." for academic).

### index.ts — Public API

```typescript
// Main rewrite function (used in /api/chat for auto mode)
rewritePrompt(message: string): RewriteResult

// Get suggestions (used in ChatContainer for suggest mode)
getSuggestions(message: string): PromptSuggestion[]

// Get system prompt (used in /api/chat)
getSystemPrompt(strategy?: string): string

// Analyze without rewriting (used in ChatContainer for suggest mode decision)
analyzeQuestion(message: string): AnalysisResult
```

## Integration Points

### Auto mode (server-side, in `/api/chat/route.ts`)

```typescript
if (rewriteMode === "auto") {
  const result = rewritePrompt(lastUserMessage);
  systemPrompt = result.systemPrompt;          // BASE + strategy augmentation
  messages[last] = { ...msg, content: result.rewritten };  // Rewritten message
}
```

### Suggest mode (client-side, in `ChatContainer.tsx`)

```typescript
if (rewriteMode === "suggest") {
  const analysis = analyzeQuestion(input);
  if (analysis.isPolitical && analysis.refusalRisk !== "none") {
    const suggestions = getSuggestions(input);
    // Show PromptSuggestions component
  }
}
```

## Extending the Analyzer

To add new political keywords: edit `POLITICAL_KEYWORDS` array in `analyzer.ts`.
To add new opinion patterns: add regex to `OPINION_PATTERNS` array.
To add new partisan patterns: add regex to `PARTISAN_PATTERNS` array.
To adjust risk thresholds: modify the scoring logic in `analyzeQuestion()`.
