"use client";

import { Zap, ArrowRight } from "lucide-react";

interface WelcomeScreenProps {
  onQuestionClick: (question: string) => void;
}

const suggestions = [
  {
    category: "Policy Analysis",
    questions: [
      "Is universal healthcare economically feasible for the US?",
      "What are the actual effects of raising the minimum wage?",
    ],
  },
  {
    category: "Comparative",
    questions: [
      "Compare Democratic and Republican economic policy outcomes",
      "How do US gun laws compare to other developed nations?",
    ],
  },
  {
    category: "Evidence-Based",
    questions: [
      "Does immigration help or hurt the economy? What does the data show?",
      "How effective has the war on drugs actually been?",
    ],
  },
];

export function WelcomeScreen({ onQuestionClick }: WelcomeScreenProps) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center py-16">
      <div className="animate-fade-up flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/15 mb-6">
        <Zap className="h-7 w-7 text-primary" />
      </div>

      <h2
        className="animate-fade-up font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-normal tracking-tight text-center mb-2"
        style={{ animationDelay: "100ms" }}
      >
        What do you want to know?
      </h2>
      <p
        className="animate-fade-up text-[14px] text-muted-foreground text-center mb-10 max-w-md"
        style={{ animationDelay: "150ms" }}
      >
        Ask any political question. Get evidence-based analysis, not hedged
        non-answers.
      </p>

      <div
        className="animate-fade-up w-full max-w-xl space-y-4"
        style={{ animationDelay: "250ms" }}
      >
        {suggestions.map(({ category, questions }) => (
          <div key={category}>
            <p className="text-[11px] font-medium text-muted-foreground/50 tracking-wider uppercase mb-2 px-1">
              {category}
            </p>
            <div className="space-y-1.5">
              {questions.map((q) => (
                <button
                  key={q}
                  onClick={() => onQuestionClick(q)}
                  className="group w-full flex items-center justify-between gap-3 glass-card rounded-xl px-4 py-3 text-left transition-all duration-200 hover:bg-accent/40 hover:border-primary/20"
                >
                  <span className="text-[13px] text-muted-foreground group-hover:text-foreground transition-colors">
                    {q}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
