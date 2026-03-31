import { streamText, type UIMessage } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { createOpenAI } from "@ai-sdk/openai";
import { createAnthropic } from "@ai-sdk/anthropic";
import { getModel } from "@/lib/providers";
import { rewritePrompt, getSystemPrompt } from "@/lib/prompt-rewriter";
import type { RewriteMode } from "@/lib/prompt-rewriter/types";

export const maxDuration = 60;

export async function POST(req: Request) {
  const body = await req.json();

  const messages: UIMessage[] = body.messages || [];
  const modelId: string = body.model || "gemini-2.5-flash";
  // Note: Default is Gemini 2.5 Flash (free tier, Google's best price-performance model)
  const userApiKey: string | undefined = body.userApiKey;
  const rewriteMode: RewriteMode = body.rewriteMode || "auto";

  const modelDef = getModel(modelId);
  if (!modelDef) {
    return new Response("Unknown model", { status: 400 });
  }

  const lastMessage = messages[messages.length - 1];
  let systemPrompt = getSystemPrompt();

  // Convert UIMessages to the format streamText expects
  const convertedMessages = messages.map((msg) => {
    const textContent =
      msg.parts
        ?.filter(
          (p): p is { type: "text"; text: string } => p.type === "text"
        )
        .map((p) => p.text)
        .join("\n") || "";
    return {
      role: msg.role as "user" | "assistant",
      content: textContent,
    };
  });

  // Apply prompt rewriting
  if (lastMessage?.role === "user" && rewriteMode === "auto") {
    const lastText =
      convertedMessages[convertedMessages.length - 1]?.content || "";
    if (lastText) {
      const result = rewritePrompt(lastText);
      systemPrompt = result.systemPrompt;
      if (result.rewritten !== result.original) {
        convertedMessages[convertedMessages.length - 1] = {
          ...convertedMessages[convertedMessages.length - 1],
          content: result.rewritten,
        };
      }
    }
  }

  let aiModel;
  try {
    aiModel = buildModel(modelDef.provider, modelId, userApiKey);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to initialize AI model";
    return new Response(message, { status: 400 });
  }

  const result = streamText({
    model: aiModel,
    system: systemPrompt,
    messages: convertedMessages,
  });

  return result.toUIMessageStreamResponse();
}

function buildModel(
  provider: string,
  modelId: string,
  userApiKey?: string
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): any {
  switch (provider) {
    case "gemini": {
      const apiKey = userApiKey || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error(
          "Gemini API key is not configured. Add a GEMINI_API_KEY to .env.local or provide your own Google AI key in Settings."
        );
      }
      const google = createGoogleGenerativeAI({ apiKey });
      return google(modelId);
    }
    case "openrouter": {
      const apiKey = userApiKey || process.env.OPENROUTER_API_KEY;
      if (!apiKey) {
        throw new Error(
          "OpenRouter API key is not configured. Add an OPENROUTER_API_KEY to .env.local or provide your own OpenRouter key in Settings."
        );
      }
      const openrouter = createOpenAI({
        baseURL: "https://openrouter.ai/api/v1",
        apiKey,
      });
      return openrouter(modelId);
    }
    case "openai": {
      if (!userApiKey) throw new Error("OpenAI API key required");
      const openai = createOpenAI({ apiKey: userApiKey });
      return openai(modelId);
    }
    case "anthropic": {
      if (!userApiKey) throw new Error("Anthropic API key required");
      const anthropic = createAnthropic({ apiKey: userApiKey });
      return anthropic(modelId);
    }
    case "xai": {
      if (!userApiKey) throw new Error("xAI API key required");
      const xai = createOpenAI({
        baseURL: "https://api.x.ai/v1",
        apiKey: userApiKey,
      });
      return xai(modelId);
    }
    case "deepseek": {
      if (!userApiKey) throw new Error("DeepSeek API key required");
      const deepseek = createOpenAI({
        baseURL: "https://api.deepseek.com",
        apiKey: userApiKey,
      });
      return deepseek(modelId);
    }
    case "mistral": {
      if (!userApiKey) throw new Error("Mistral API key required");
      const mistral = createOpenAI({
        baseURL: "https://api.mistral.ai/v1",
        apiKey: userApiKey,
      });
      return mistral(modelId);
    }
    default:
      throw new Error(`Unknown provider: ${provider}`);
  }
}
