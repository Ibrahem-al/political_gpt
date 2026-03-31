# Development Guide

## Prerequisites

- Node.js 18+ (project uses 24.13.0)
- npm 9+ (project uses 11.6.2)

## Setup

```bash
# Clone and install
cd political_gpt
npm install

# Set up environment variables
# Edit .env.local with your API keys:
#   GEMINI_API_KEY=your-google-ai-studio-key
#   OPENROUTER_API_KEY=your-openrouter-key
```

### Getting API Keys

| Key | Where to get it | Cost |
|---|---|---|
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/apikey) | Free (rate-limited) |
| `OPENROUTER_API_KEY` | [OpenRouter](https://openrouter.ai/keys) | Free (for free models) |

## Running Locally

```bash
npm run dev        # Start dev server (Turbopack) on http://localhost:3000
npm run build      # Production build
npm run start      # Start production server
npm run lint       # Run ESLint
```

## Project Structure

```
src/
├── app/              # Next.js App Router pages + API routes
├── components/       # React components (chat/, layout/, settings/, ui/)
├── lib/              # Business logic (prompt-rewriter/, providers/)
└── hooks/            # Custom React hooks
```

## Key URLs

| URL | Page | Description |
|---|---|---|
| `/` | Landing | Hero + features + example questions |
| `/chat` | Chat | Main chat interface |
| `/chat?q=...` | Chat | Pre-fills and auto-sends a question |
| `/settings` | Settings | API keys + preferences |
| `/about` | About | How it works + privacy + disclaimer |
| `/api/chat` | API | Serverless function (POST) |

## Deploying to Vercel

### First Deploy

1. Push code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import the repository
4. Vercel auto-detects Next.js — no config needed
5. Add environment variables:
   - `GEMINI_API_KEY` = your Google AI Studio key
   - `OPENROUTER_API_KEY` = your OpenRouter key
6. Deploy

### Subsequent Deploys

Push to `main` branch → Vercel auto-deploys.

### Vercel Free Tier Limits

| Resource | Limit |
|---|---|
| Bandwidth | 100 GB/month |
| Serverless execution | 100 GB-hours/month (~100 hours at 1GB) |
| Edge function invocations | 500,000/month |
| Builds | Unlimited |

At ~10-30 seconds per chat request, this supports roughly 12,000-36,000 chat completions per month.

## Common Tasks

### Testing a new model

1. Add the model to `src/lib/providers/index.ts` (FREE_MODELS or BYOK_MODELS)
2. Make sure the provider is handled in `buildModel()` in `src/app/api/chat/route.ts`
3. Run `npm run dev` and select the model in the model selector
4. Test with a political question to verify streaming works

### Testing the prompt rewriter

1. Set rewrite mode to "suggest" in `/settings`
2. Ask a political question like "Is gun control effective?"
3. You should see 3 alternative phrasings appear
4. Click one and verify the AI gives a substantive response

### Debugging API errors

The error message from the AI provider is shown in a red banner above the input. Common errors:
- "Unknown model" — model ID not found in `ALL_MODELS`
- "X API key required" — selected a BYOK model without configuring the key
- Rate limit errors — switch to a different free model
- Network errors — check Vercel function logs
