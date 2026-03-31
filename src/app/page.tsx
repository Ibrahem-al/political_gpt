import Link from "next/link";
import {
  ArrowRight,
  Shield,
  Zap,
  BarChart3,
  Globe,
  Lock,
  Sparkles,
} from "lucide-react";
import { ThemeToggle } from "@/components/layout/ThemeToggle";

const features = [
  {
    icon: Zap,
    title: "No Hedging",
    description:
      "Get direct, substantive answers instead of 'this is a complex topic' non-responses.",
  },
  {
    icon: Shield,
    title: "Evidence-Based",
    description:
      "Analysis grounded in peer-reviewed research, policy data, and historical precedent.",
  },
  {
    icon: BarChart3,
    title: "Smart Rewriting",
    description:
      "Our engine reformulates your questions to extract the best possible answers from AI models.",
  },
  {
    icon: Globe,
    title: "Multiple Models",
    description:
      "Access Gemini, Llama, Qwen, and more for free. Add your own keys for GPT-4, Claude, Grok.",
  },
  {
    icon: Lock,
    title: "Private by Design",
    description:
      "API keys stored in your browser only. No database, no tracking, no accounts required.",
  },
  {
    icon: Sparkles,
    title: "Completely Free",
    description:
      "Works instantly with free AI models. No sign-up, no credit card, no limits.",
  },
];

const exampleQuestions = [
  "Is universal healthcare economically feasible for the US?",
  "What are the strongest arguments for and against gun control?",
  "How effective has immigration enforcement been historically?",
  "Compare the economic policies of Democrats vs Republicans",
];

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 mesh-gradient" />
      <div className="fixed inset-0 noise-bg" />

      {/* Content */}
      <div className="relative z-10">
        {/* Nav */}
        <nav className="flex items-center justify-between px-6 py-5 max-w-6xl mx-auto">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 border border-primary/20">
              <Zap className="h-4.5 w-4.5 text-primary" />
            </div>
            <span className="text-base font-semibold tracking-tight">
              Political<span className="text-primary">GPT</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/chat"
              className="text-[13px] font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Open Chat
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <section className="px-6 pt-24 pb-20 max-w-4xl mx-auto text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 mb-8">
            <div className="h-1.5 w-1.5 rounded-full bg-primary pulse-dot" />
            <span className="text-[12px] font-medium text-primary/90 tracking-wide uppercase">
              Free &middot; No Sign-up Required
            </span>
          </div>

          <h1
            className="animate-fade-up font-[family-name:var(--font-display)] text-5xl sm:text-6xl md:text-7xl font-normal leading-[1.05] tracking-tight mb-6"
            style={{ animationDelay: "100ms" }}
          >
            Political questions
            <br />
            deserve{" "}
            <span className="animated-gradient-text italic">real answers</span>
          </h1>

          <p
            className="animate-fade-up text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10"
            style={{ animationDelay: "200ms" }}
          >
            AI platforms hedge and refuse political questions. PoliticalGPT
            rewrites your prompts to extract direct, evidence-based analysis
            from the same models.
          </p>

          <div
            className="animate-fade-up flex flex-col sm:flex-row items-center justify-center gap-3"
            style={{ animationDelay: "300ms" }}
          >
            <Link
              href="/chat"
              className="group flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 glow-indigo"
            >
              Start Asking
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/about"
              className="flex items-center gap-2 rounded-xl border border-border/50 px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:border-border"
            >
              How It Works
            </Link>
          </div>
        </section>

        {/* Divider */}
        <div className="max-w-2xl mx-auto px-6">
          <div className="glow-line" />
        </div>

        {/* Example questions */}
        <section
          className="animate-fade-up px-6 py-16 max-w-3xl mx-auto"
          style={{ animationDelay: "400ms" }}
        >
          <p className="text-center text-[12px] font-medium text-muted-foreground/60 tracking-widest uppercase mb-6">
            Try asking
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {exampleQuestions.map((q) => (
              <Link
                key={q}
                href={`/chat?q=${encodeURIComponent(q)}`}
                className="group glass-card rounded-xl px-4 py-3.5 transition-all duration-200 hover:bg-accent/40 hover:border-primary/20"
              >
                <p className="text-[13px] text-muted-foreground group-hover:text-foreground transition-colors leading-relaxed">
                  &ldquo;{q}&rdquo;
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* Features */}
        <section
          className="animate-fade-up px-6 py-16 max-w-5xl mx-auto"
          style={{ animationDelay: "500ms" }}
        >
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="glass-card rounded-xl p-5 transition-all duration-200 hover:border-primary/15"
              >
                <div className="flex items-center gap-3 mb-2.5">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-4 w-4 text-primary/80" />
                  </div>
                  <h3 className="text-[14px] font-semibold">{title}</h3>
                </div>
                <p className="text-[13px] text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-6 py-20 text-center">
          <p className="text-muted-foreground/50 text-sm mb-4">
            No API keys needed. No sign-up. Just ask.
          </p>
          <Link
            href="/chat"
            className="group inline-flex items-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 glow-indigo"
          >
            Open PoliticalGPT
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/20 px-6 py-6">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-muted-foreground/40">
            <p>
              PoliticalGPT provides AI-generated analysis. Verify important
              claims independently.
            </p>
            <p>Not affiliated with any political party or organization.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
