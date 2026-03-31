# Adding New Models

## Adding a Model to an Existing Provider

**Example:** Adding `gpt-5.5` to OpenAI.

### Step 1: Add to model catalog

Edit `src/lib/providers/index.ts`:

```typescript
// In BYOK_MODELS array, under the OpenAI section:
{
  id: "gpt-5.5",                    // Exact API model ID
  name: "GPT-5.5",                  // Display name
  provider: "openai",               // Must match a ProviderType
  tier: "byok",                     // "free" or "byok"
  category: "flagship",             // flagship | fast | reasoning | budget | open-source
  description: "OpenAI's newest flagship model",
},
```

That's it. The model will appear in the selector and route through the existing OpenAI provider.

### Step 2: Verify

```bash
npm run build  # Check for TypeScript errors
npm run dev    # Test in browser
```

## Adding a New Provider

**Example:** Adding Cohere as a new provider.

### Step 1: Update types

Edit `src/lib/providers/types.ts`:
```typescript
export type ProviderType =
  | "gemini" | "openrouter" | "openai" | "anthropic"
  | "xai" | "deepseek" | "mistral"
  | "cohere";  // ← Add here
```

### Step 2: Add provider key mapping

Edit `src/lib/providers/index.ts`, in `getProviderKeyName()`:
```typescript
const map: Record<string, string> = {
  // ... existing entries
  cohere: "cohere",  // ← Add here
};
```

### Step 3: Add models

In `src/lib/providers/index.ts`, add to `BYOK_MODELS`:
```typescript
{
  id: "command-r-plus",
  name: "Command R+",
  provider: "cohere",
  tier: "byok",
  category: "flagship",
  description: "Cohere's enterprise RAG model",
},
```

### Step 4: Add provider to API route

Edit `src/app/api/chat/route.ts`, add a case in `buildModel()`:

```typescript
case "cohere": {
  if (!userApiKey) throw new Error("Cohere API key required");
  // If OpenAI-compatible:
  const cohere = createOpenAI({
    baseURL: "https://api.cohere.com/compatibility/v1",
    apiKey: userApiKey,
  });
  return cohere(modelId);
  // If NOT OpenAI-compatible, install a dedicated SDK:
  // npm install @ai-sdk/cohere
  // import { createCohere } from "@ai-sdk/cohere";
  // const cohere = createCohere({ apiKey: userApiKey });
  // return cohere(modelId);
}
```

### Step 5: Add API key support

Edit `src/hooks/useApiKeys.ts`:
```typescript
export interface ApiKeys {
  // ... existing keys
  cohere?: string;  // ← Add here
}
```

### Step 6: Add to settings UI

Edit `src/components/settings/ApiKeyManager.tsx`, add to `providers` array:
```typescript
{
  id: "cohere" as const,
  name: "Cohere",
  description: "Unlocks Command R+ and other Cohere models",
  placeholder: "...",
  docsUrl: "https://dashboard.cohere.com/api-keys",
},
```

### Step 7: Verify

```bash
npm run build
npm run dev
# Go to /settings, add a Cohere key, select the model, test a question
```

## Adding a Free Model (OpenRouter)

OpenRouter free models just need to be added to `FREE_MODELS` in `src/lib/providers/index.ts` with `provider: "openrouter"`. The `:free` suffix in the model ID is what makes it free on OpenRouter's end.

```typescript
{
  id: "some-org/some-model:free",
  name: "Some Model",
  provider: "openrouter",
  tier: "free",
  category: "open-source",
  description: "Description here",
},
```

No other changes needed — OpenRouter routing already exists.

## Checking for New Models

Models change frequently. To research current models:
1. Check provider docs (Google AI, OpenAI, Anthropic, xAI, etc.)
2. Check [OpenRouter models page](https://openrouter.ai/models) for free models
3. Update `research/ai_model_catalog_march_2026.md` with findings
4. Update `src/lib/providers/index.ts` with new model IDs
