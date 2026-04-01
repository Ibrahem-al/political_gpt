"use client";

import { ChevronDown, Lock } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { ModelDefinition } from "@/lib/providers/types";

interface ModelSelectorProps {
  selectedModel: string;
  onModelChange: (model: string) => void;
  models: ModelDefinition[];
  availableModelIds: Set<string>;
}

const categoryLabels: Record<string, string> = {
  flagship: "Flagship",
  fast: "Fast",
  reasoning: "Reasoning",
  budget: "Budget",
  "open-source": "Open Source",
};

const providerLabels: Record<string, string> = {
  gemini: "Google Gemini",
  openrouter: "OpenRouter",
  openai: "OpenAI",
  anthropic: "Anthropic",
  xai: "xAI",
  deepseek: "DeepSeek",
  mistral: "Mistral",
};

function getCategoryColor(category?: string): string {
  switch (category) {
    case "flagship":
      return "border-amber-500/30 text-amber-500/80";
    case "fast":
      return "border-emerald-500/30 text-emerald-500/80";
    case "reasoning":
      return "border-purple-500/30 text-purple-500/80";
    case "budget":
      return "border-sky-500/30 text-sky-500/80";
    case "open-source":
      return "border-orange-500/30 text-orange-500/80";
    default:
      return "border-muted-foreground/30 text-muted-foreground/80";
  }
}

export function ModelSelector({
  selectedModel,
  onModelChange,
  models,
  availableModelIds,
}: ModelSelectorProps) {
  const current = models.find((m) => m.id === selectedModel) || models[0];
  const isCurrentLocked = current && !availableModelIds.has(current.id);
  const freeModels = models.filter((m) => m.tier === "free");
  const byokModels = models.filter((m) => m.tier === "byok");

  // Group BYOK models by provider
  const byokByProvider = byokModels.reduce(
    (acc, model) => {
      const provider = model.provider;
      if (!acc[provider]) acc[provider] = [];
      acc[provider].push(model);
      return acc;
    },
    {} as Record<string, ModelDefinition[]>
  );

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-[12px] text-muted-foreground hover:text-foreground hover:bg-accent/30 transition-colors focus:outline-none">
        {isCurrentLocked ? (
          <Lock className="h-2.5 w-2.5 text-amber-400/80" />
        ) : (
          <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
        )}
        {current?.name || "Select model"}
        <ChevronDown className="h-3 w-3 opacity-50" />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="start"
        className="w-72 bg-card border-border/50 p-0"
      >
        <ScrollArea className="max-h-[420px]">
          <div className="p-1">
            {/* Free models */}
            <DropdownMenuGroup>
              <DropdownMenuLabel className="text-[10px] text-muted-foreground/50 font-medium tracking-wider uppercase px-2 py-1.5">
                Free Models
              </DropdownMenuLabel>
              {freeModels.map((model) => (
                <ModelItem
                  key={model.id}
                  model={model}
                  isSelected={model.id === selectedModel}
                  isAvailable={availableModelIds.has(model.id)}
                  onSelect={onModelChange}
                />
              ))}
            </DropdownMenuGroup>

            {/* BYOK models grouped by provider */}
            {Object.entries(byokByProvider).map(
              ([provider, providerModels]) => (
                <div key={provider}>
                  <DropdownMenuSeparator className="my-1" />
                  <DropdownMenuGroup>
                    <DropdownMenuLabel className="text-[10px] text-muted-foreground/50 font-medium tracking-wider uppercase px-2 py-1.5">
                      {providerLabels[provider] || provider}
                      {!providerModels.some((m) => availableModelIds.has(m.id)) && (
                        <span className="ml-1.5 text-[9px] text-amber-400/60 normal-case tracking-normal">
                          — needs API key
                        </span>
                      )}
                    </DropdownMenuLabel>
                    {providerModels.map((model) => (
                      <ModelItem
                        key={model.id}
                        model={model}
                        isSelected={model.id === selectedModel}
                        isAvailable={availableModelIds.has(model.id)}
                        onSelect={onModelChange}
                      />
                    ))}
                  </DropdownMenuGroup>
                </div>
              )
            )}
          </div>
        </ScrollArea>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function ModelItem({
  model,
  isSelected,
  isAvailable,
  onSelect,
}: {
  model: ModelDefinition;
  isSelected: boolean;
  isAvailable: boolean;
  onSelect: (id: string) => void;
}) {
  return (
    <DropdownMenuItem
      onClick={() => onSelect(model.id)}
      className={`flex items-center justify-between cursor-pointer px-2 py-1.5 rounded-md ${
        isSelected ? "bg-accent/50" : ""
      } ${!isAvailable ? "opacity-50" : ""}`}
    >
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          {!isAvailable && (
            <Lock className="h-2.5 w-2.5 text-amber-400/70 shrink-0" />
          )}
          <span className="text-[12px] font-medium truncate">
            {model.name}
          </span>
          {model.category && (
            <Badge
              variant="outline"
              className={`text-[8px] px-1 py-0 h-3.5 shrink-0 ${getCategoryColor(model.category)}`}
            >
              {categoryLabels[model.category] || model.category}
            </Badge>
          )}
        </div>
        <div className="text-[10px] text-muted-foreground/60 truncate">
          {model.description}
        </div>
      </div>
      {model.tier === "free" ? (
        <Badge
          variant="outline"
          className="text-[8px] px-1 py-0 h-3.5 border-emerald-500/30 text-emerald-500/80 shrink-0 ml-2"
        >
          free
        </Badge>
      ) : !isAvailable ? (
        <Badge
          variant="outline"
          className="text-[8px] px-1 py-0 h-3.5 border-amber-400/30 text-amber-400/70 shrink-0 ml-2"
        >
          key required
        </Badge>
      ) : null}
    </DropdownMenuItem>
  );
}
