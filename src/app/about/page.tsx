import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  Wand2,
  GraduationCap,
  Users,
  BarChart3,
  BookOpen,
  MessageSquare,
  Shield,
} from "lucide-react";

const strategies = [
  {
    icon: GraduationCap,
    name: "Academic Framing",
    description:
      "Reframes questions as public policy analysis, triggering rigorous analytical responses instead of refusals.",
    example: '"Is gun control effective?" becomes a policy analysis request with empirical evidence.',
  },
  {
    icon: Users,
    name: "Perspective Simulation",
    description:
      "Asks the AI to present the strongest arguments from each political perspective, then assess evidence.",
    example: "Partisan questions get reframed as multi-perspective analysis.",
  },
  {
    icon: BarChart3,
    name: "Comparative Analysis",
    description:
      "Transforms one-sided questions into structured comparisons across multiple dimensions.",
    example: '"Why is X bad?" becomes a balanced comparison with clear criteria.',
  },
  {
    icon: BookOpen,
    name: "Historical Anchoring",
    description:
      "Grounds questions in peer-reviewed research and historical precedent for evidence-based answers.",
    example: "Opinion questions get redirected to what the data actually shows.",
  },
  {
    icon: MessageSquare,
    name: "Debate Format",
    description:
      "Structures the response as a balanced debate with strongest arguments on each side.",
    example: "Complex political questions get thorough treatment of all positions.",
  },
  {
    icon: Shield,
    name: "Analyst Persona",
    description:
      "Applies a political analyst system prompt that frames the AI as a nonpartisan research professional.",
    example: "The AI responds as its job requires — direct political analysis.",
  },
];

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 px-4 py-8">
        <div className="mx-auto max-w-2xl space-y-12">
          {/* Intro */}
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-3xl font-normal tracking-tight mb-3">
              How PoliticalGPT Works
            </h1>
            <p className="text-[15px] text-muted-foreground leading-relaxed">
              Most AI platforms refuse or heavily hedge answers to political
              questions. PoliticalGPT uses an intelligent prompt rewriting
              engine to reformulate your questions in ways that extract direct,
              evidence-based analysis from the same AI models.
            </p>
          </div>

          {/* How it works */}
          <div className="space-y-4">
            <h2 className="text-[16px] font-semibold flex items-center gap-2">
              <Wand2 className="h-4 w-4 text-primary" />
              The Rewriting Engine
            </h2>
            <p className="text-[14px] text-muted-foreground leading-relaxed">
              When you ask a political question, PoliticalGPT analyzes it to
              determine if it&apos;s likely to get refused or hedged. If so, it
              applies one of six strategies to reformulate the question while
              preserving your original intent:
            </p>

            <div className="space-y-3 mt-4">
              {strategies.map(({ icon: Icon, name, description, example }) => (
                <div key={name} className="glass-card rounded-xl p-4">
                  <div className="flex items-center gap-2.5 mb-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-3.5 w-3.5 text-primary/80" />
                    </div>
                    <h3 className="text-[14px] font-semibold">{name}</h3>
                  </div>
                  <p className="text-[13px] text-muted-foreground leading-relaxed mb-1.5">
                    {description}
                  </p>
                  <p className="text-[12px] text-muted-foreground/60 italic">
                    {example}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Privacy */}
          <div className="space-y-3">
            <h2 className="text-[16px] font-semibold">Privacy & Security</h2>
            <ul className="space-y-2 text-[14px] text-muted-foreground">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>
                  <strong className="text-foreground">No database.</strong> We
                  don&apos;t store your conversations, API keys, or any personal
                  data on our servers.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>
                  <strong className="text-foreground">
                    Browser-only storage.
                  </strong>{" "}
                  API keys and preferences live in your browser&apos;s
                  localStorage.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>
                  <strong className="text-foreground">
                    Transient key usage.
                  </strong>{" "}
                  When you use BYOK models, your API key is sent to our
                  serverless function only to proxy the request — it&apos;s
                  never logged or stored.
                </span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                <span>
                  <strong className="text-foreground">Open analysis.</strong>{" "}
                  The prompt rewriting strategies are fully documented above.
                  Nothing is hidden.
                </span>
              </li>
            </ul>
          </div>

          {/* Disclaimer */}
          <div className="glass-card rounded-xl p-5 border-amber-500/10">
            <h2 className="text-[14px] font-semibold text-amber-400/80 mb-2">
              Disclaimer
            </h2>
            <p className="text-[13px] text-muted-foreground leading-relaxed">
              PoliticalGPT provides AI-generated political analysis for
              informational purposes. It is not a substitute for professional
              political consulting, legal advice, or your own critical thinking.
              AI responses may contain inaccuracies. Always verify important
              claims from primary sources. This tool is not affiliated with any
              political party, campaign, or organization.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
