"use client";

import { useState, useCallback, useRef, useEffect } from "react";

interface RateLimitConfig {
  maxPerMinute: number;
  maxPerDay: number;
}

interface RateLimitState {
  isLimited: boolean;
  retryAfterSeconds: number;
  dailyRemaining: number;
  minuteRemaining: number;
}

const DAILY_STORAGE_KEY = "pgpt-rate-daily";

function getTodayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function getDailyCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const stored = JSON.parse(localStorage.getItem(DAILY_STORAGE_KEY) || "{}");
    if (stored.date === getTodayKey()) return stored.count || 0;
    return 0;
  } catch {
    return 0;
  }
}

function setDailyCount(count: number) {
  localStorage.setItem(
    DAILY_STORAGE_KEY,
    JSON.stringify({ date: getTodayKey(), count })
  );
}

export function useRateLimit(config: RateLimitConfig = { maxPerMinute: 15, maxPerDay: 150 }) {
  const minuteTimestamps = useRef<number[]>([]);
  const [state, setState] = useState<RateLimitState>({
    isLimited: false,
    retryAfterSeconds: 0,
    dailyRemaining: config.maxPerDay,
    minuteRemaining: config.maxPerMinute,
  });

  // Countdown timer for retry
  useEffect(() => {
    if (state.retryAfterSeconds <= 0) return;
    const interval = setInterval(() => {
      setState((prev) => {
        const next = prev.retryAfterSeconds - 1;
        if (next <= 0) return { ...prev, isLimited: false, retryAfterSeconds: 0 };
        return { ...prev, retryAfterSeconds: next };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [state.retryAfterSeconds > 0]);

  // Init daily count on mount
  useEffect(() => {
    const daily = getDailyCount();
    setState((prev) => ({
      ...prev,
      dailyRemaining: Math.max(0, config.maxPerDay - daily),
    }));
  }, [config.maxPerDay]);

  const checkLimit = useCallback((): boolean => {
    const now = Date.now();

    // Clean up timestamps older than 60s
    minuteTimestamps.current = minuteTimestamps.current.filter(
      (t) => now - t < 60_000
    );

    const minuteCount = minuteTimestamps.current.length;
    const dailyCount = getDailyCount();

    // Check daily limit
    if (dailyCount >= config.maxPerDay) {
      setState({
        isLimited: true,
        retryAfterSeconds: 0,
        dailyRemaining: 0,
        minuteRemaining: Math.max(0, config.maxPerMinute - minuteCount),
      });
      return false;
    }

    // Check per-minute limit
    if (minuteCount >= config.maxPerMinute) {
      const oldest = minuteTimestamps.current[0];
      const retryAfter = Math.ceil((oldest + 60_000 - now) / 1000);
      setState({
        isLimited: true,
        retryAfterSeconds: retryAfter,
        dailyRemaining: Math.max(0, config.maxPerDay - dailyCount),
        minuteRemaining: 0,
      });
      return false;
    }

    return true;
  }, [config.maxPerMinute, config.maxPerDay]);

  const recordRequest = useCallback(() => {
    minuteTimestamps.current.push(Date.now());
    const daily = getDailyCount() + 1;
    setDailyCount(daily);

    const minuteCount = minuteTimestamps.current.length;
    setState({
      isLimited: false,
      retryAfterSeconds: 0,
      dailyRemaining: Math.max(0, config.maxPerDay - daily),
      minuteRemaining: Math.max(0, config.maxPerMinute - minuteCount),
    });
  }, [config.maxPerMinute, config.maxPerDay]);

  return { ...state, checkLimit, recordRequest };
}
