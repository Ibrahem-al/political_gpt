# UI Patterns

Reusable visual patterns used across the app.

## Glass Card Pattern

Used for all interactive/content cards:

```tsx
<div className="glass-card rounded-xl p-4 transition-all duration-200 hover:border-primary/15">
  {/* content */}
</div>
```

With focus glow (input bar):
```tsx
<div className="glass-card rounded-2xl overflow-hidden transition-all focus-within:border-primary/30 focus-within:shadow-[0_0_20px_-6px_oklch(0.65_0.2_265_/_20%)]">
```

## Icon + Label Pattern

Used for avatars, feature cards, nav items:

```tsx
<div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
  <Icon className="h-4 w-4 text-primary/80" />
</div>
```

Variants:
- `bg-primary/15 border border-primary/20` — AI avatar, logo
- `bg-accent border border-border/50` — user avatar
- `bg-primary/10` — feature icons (no border)

## Badge Pattern

Category badges in model selector:
```tsx
<Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-amber-500/30 text-amber-500/80">
  Flagship
</Badge>
```

Free badge:
```tsx
<Badge variant="outline" className="text-[8px] px-1 py-0 h-3.5 border-emerald-500/30 text-emerald-500/80">
  free
</Badge>
```

## Status Dot Pattern

Green dot for active/connected:
```tsx
<div className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
```

Pulsing dot for loading:
```tsx
<div className="h-1.5 w-1.5 rounded-full bg-primary/60 pulse-dot" />
```

## Staggered Animation Pattern

Used on landing page and welcome screen:
```tsx
<h1 className="animate-fade-up" style={{ animationDelay: "100ms" }}>...</h1>
<p className="animate-fade-up" style={{ animationDelay: "200ms" }}>...</p>
<div className="animate-fade-up" style={{ animationDelay: "300ms" }}>...</div>
```

## Section Label Pattern

Uppercase tracking labels for categorized content:
```tsx
<p className="text-[11px] font-medium text-muted-foreground/50 tracking-wider uppercase mb-2 px-1">
  Category Name
</p>
```

Or even smaller for dropdown menus:
```tsx
<DropdownMenuLabel className="text-[10px] text-muted-foreground/50 font-medium tracking-wider uppercase px-2 py-1.5">
```

## Sticky Input Pattern

Chat input sticks to bottom with gradient fade:
```tsx
<div className="sticky bottom-0 pb-4 pt-2 bg-gradient-to-t from-background via-background to-transparent">
  <ChatInput />
</div>
```

## Primary Button Pattern

```tsx
<button className="group flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110 glow-indigo">
  Label
  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
</button>
```

## Outline Button Pattern

```tsx
<button className="flex items-center gap-2 rounded-xl border border-border/50 px-6 py-3 text-sm font-medium text-muted-foreground transition-all hover:text-foreground hover:border-border">
  Label
</button>
```

## Header Backdrop Pattern

```tsx
<header className="sticky top-0 z-50 w-full border-b border-border/50 bg-background/80 backdrop-blur-xl">
```

## List with Bullet Dots

```tsx
<li className="flex items-start gap-2">
  <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
  <span>Content text</span>
</li>
```
