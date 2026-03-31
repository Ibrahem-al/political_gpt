# PoliticalGPT Documentation

> **For Claude Code / AI assistants**: Start here. This index maps every part of the application.

## Quick Start

```bash
npm install
# Add API keys to .env.local (GEMINI_API_KEY, OPENROUTER_API_KEY)
npm run dev
# Open http://localhost:3000
```

## Documentation Map

### Architecture
- [**ARCHITECTURE.md**](./architecture/ARCHITECTURE.md) — System overview, data flow, how everything connects
- [**FILE_MAP.md**](./architecture/FILE_MAP.md) — Every file in the project with purpose and dependencies
- [**STATE_MANAGEMENT.md**](./architecture/STATE_MANAGEMENT.md) — All state, localStorage keys, data flow between components
- [**DECISIONS.md**](./architecture/DECISIONS.md) — Why we made the choices we did (critical context)

### API
- [**CHAT_ROUTE.md**](./api/CHAT_ROUTE.md) — The `/api/chat` serverless function: request/response format, provider routing
- [**PROVIDERS.md**](./api/PROVIDERS.md) — All 7 AI providers, their model IDs, API base URLs, auth patterns
- [**AI_SDK_V6.md**](./api/AI_SDK_V6.md) — Vercel AI SDK v6 specifics — breaking changes from v4/v5, current API patterns

### Components
- [**CHAT_SYSTEM.md**](./components/CHAT_SYSTEM.md) — ChatContainer, MessageList, MessageBubble, ChatInput, ModelSelector
- [**PROMPT_REWRITER.md**](./components/PROMPT_REWRITER.md) — The core engine: analyzer, 6 strategies, system prompts, integration
- [**SETTINGS.md**](./components/SETTINGS.md) — ApiKeyManager, ApiKeyInput, PreferencesPanel

### Design
- [**DESIGN_SYSTEM.md**](./design/DESIGN_SYSTEM.md) — Colors, fonts, CSS utilities, component styling patterns
- [**UI_PATTERNS.md**](./design/UI_PATTERNS.md) — Glass cards, animations, glow effects, responsive patterns

### Guides
- [**DEVELOPMENT.md**](./guides/DEVELOPMENT.md) — Setup, running, building, deploying to Vercel
- [**ADDING_MODELS.md**](./guides/ADDING_MODELS.md) — Step-by-step: how to add a new AI provider or model
- [**ADDING_STRATEGIES.md**](./guides/ADDING_STRATEGIES.md) — How to add a new prompt rewriting strategy
- [**KNOWN_ISSUES.md**](./guides/KNOWN_ISSUES.md) — Current limitations, TODOs, and things to watch for

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js (App Router) | 16.2.1 |
| Language | TypeScript | 5.x |
| Styling | Tailwind CSS v4 + shadcn/ui | 4.x |
| AI SDK | Vercel AI SDK | 6.0.142 |
| React | React | 19.2.4 |
| Icons | Lucide React | 1.7.x |
| Deployment | Vercel (free tier) | — |
| Database | None (localStorage only) | — |

## Project Purpose

PoliticalGPT is a free web app that helps users get substantive answers to political questions from AI models. Most AI platforms hedge or refuse political questions. PoliticalGPT:

1. Provides **18 free AI models** that work instantly (no setup)
2. Supports **21 BYOK models** across 7 providers (user pastes their own API keys)
3. Runs a **prompt rewriting engine** with 6 strategies to reformulate political questions so AI models give direct, evidence-based analysis instead of hedged refusals
4. Stores everything in **localStorage** — no database, no server-side storage, no accounts
5. Deploys on **Vercel free tier** at zero cost to the developer
