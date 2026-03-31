export function Footer() {
  return (
    <footer className="border-t border-border/30 py-4 px-4">
      <div className="mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground/60">
        <p>
          PoliticalGPT provides AI-generated analysis. Verify important claims
          independently.
        </p>
        <p>Not affiliated with any political party or organization.</p>
      </div>
    </footer>
  );
}
