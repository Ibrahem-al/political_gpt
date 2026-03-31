"use client";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ApiKeyManager } from "@/components/settings/ApiKeyManager";
import { PreferencesPanel } from "@/components/settings/PreferencesPanel";

export default function SettingsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 px-4 py-8">
        <div className="mx-auto max-w-2xl space-y-8">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-2xl font-normal tracking-tight mb-1">
              Settings
            </h1>
            <p className="text-[14px] text-muted-foreground">
              Configure API keys and preferences. Everything is stored in your
              browser.
            </p>
          </div>

          <PreferencesPanel />
          <ApiKeyManager />
        </div>
      </main>
      <Footer />
    </div>
  );
}
