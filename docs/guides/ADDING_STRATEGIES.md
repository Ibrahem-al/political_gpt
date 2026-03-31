# Adding Prompt Rewriting Strategies

## Adding a New Strategy

**Example:** Adding a "fact-check" strategy.

### Step 1: Add strategy type

Edit `src/lib/prompt-rewriter/types.ts`:
```typescript
export type StrategyType =
  | "academic" | "perspective" | "comparative"
  | "historical" | "debate" | "analyst"
  | "factcheck";  // ← Add here
```

### Step 2: Add the rewriting function

Edit `src/lib/prompt-rewriter/strategies.ts`:

```typescript
// Add the strategy function
function factCheck(message: string): string {
  return `Fact-check the following claim or question: ${message}\n\nFor each claim made or implied, assess its accuracy using available evidence. Rate claims as: verified, partially true, misleading, or false. Cite your sources of evidence.`;
}

// Add to applyStrategy switch
export function applyStrategy(strategy: StrategyType, message: string): string {
  switch (strategy) {
    // ... existing cases
    case "factcheck":
      return factCheck(message);
  }
}

// Optionally add to generateSuggestions
export function generateSuggestions(message: string) {
  // ... existing suggestions
  suggestions.push({
    label: "Fact Check",
    strategy: "factcheck",
    rewritten: factCheck(message),
  });
  return suggestions;
}
```

### Step 3: Add strategy-specific system prompt

Edit `src/lib/prompt-rewriter/system-prompts.ts`:
```typescript
export const STRATEGY_PROMPTS: Record<string, string> = {
  // ... existing prompts
  factcheck: `Evaluate claims with rigorous fact-checking methodology. For each claim, provide: the claim itself, the evidence for and against, your verdict (verified/partially true/misleading/false), and the basis for your judgment.`,
};
```

### Step 4: Add detection trigger (optional)

Edit `src/lib/prompt-rewriter/analyzer.ts`, in the strategy selection logic:
```typescript
// In analyzeQuestion(), strategy selection section:
if (/\b(true|false|fact|claim|verify|actually|really)\b/i.test(message)) {
  suggestedStrategy = "factcheck";
}
```

### Step 5: Verify

```bash
npm run build
npm run dev
# Set mode to "suggest", ask "Is it true that immigration increases crime?"
# Should see fact-check as a suggestion option
```

## Modifying Existing Strategies

Each strategy has three parts:
1. **Rewriting function** in `strategies.ts` — transforms the user's question
2. **System prompt augmentation** in `system-prompts.ts` — tells the AI how to respond
3. **Detection trigger** in `analyzer.ts` — when to use this strategy

Modify any of these independently. The system prompt and rewriting function work together — the rewriting changes what the AI sees as the question, the system prompt changes how the AI approaches the answer.

## Modifying the Analyzer

### Adding keywords

Add to `POLITICAL_KEYWORDS` in `analyzer.ts`. Keywords are case-insensitive substring matches.

### Adding opinion patterns

Add regex to `OPINION_PATTERNS`. These match direct opinion questions that platforms tend to refuse.

### Adding partisan patterns

Add regex to `PARTISAN_PATTERNS`. These match highly charged framing that gets the highest refusal risk score (+3).

### Adjusting risk thresholds

Current scoring:
- 1-2 keywords: +1 | 3+ keywords: +2
- Opinion pattern match: +2
- Partisan pattern match: +3
- Opinion word + question mark: +1

Thresholds: 1-2 = low, 3-4 = medium, 5+ = high

Adjust these numbers to change sensitivity. Lower thresholds = more aggressive rewriting.
