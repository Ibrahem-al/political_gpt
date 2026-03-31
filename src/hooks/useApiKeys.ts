"use client";

import { useLocalStorage } from "./useLocalStorage";

export interface ApiKeys {
  openai?: string;
  anthropic?: string;
  google?: string;
  xai?: string;
  openrouter?: string;
  deepseek?: string;
  mistral?: string;
}

export function useApiKeys() {
  const [keys, setKeys, isLoaded] = useLocalStorage<ApiKeys>(
    "pgpt-api-keys",
    {}
  );

  const setKey = (provider: keyof ApiKeys, key: string) => {
    setKeys((prev) => ({
      ...prev,
      [provider]: key || undefined,
    }));
  };

  const removeKey = (provider: keyof ApiKeys) => {
    setKeys((prev) => {
      const next = { ...prev };
      delete next[provider];
      return next;
    });
  };

  const hasKey = (provider: keyof ApiKeys) => Boolean(keys[provider]);

  return { keys, setKey, removeKey, hasKey, isLoaded };
}
