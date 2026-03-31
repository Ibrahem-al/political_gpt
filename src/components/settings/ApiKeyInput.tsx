"use client";

import { useState } from "react";
import { Eye, EyeOff, ExternalLink, Trash2 } from "lucide-react";

interface ApiKeyInputProps {
  name: string;
  description: string;
  placeholder: string;
  docsUrl: string;
  value: string;
  onChange: (value: string) => void;
  onRemove: () => void;
}

export function ApiKeyInput({
  name,
  description,
  placeholder,
  docsUrl,
  value,
  onChange,
  onRemove,
}: ApiKeyInputProps) {
  const [show, setShow] = useState(false);
  const [editing, setEditing] = useState(false);
  const hasKey = Boolean(value);

  return (
    <div className="glass-card rounded-xl p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-[13px] font-semibold">{name}</h3>
            {hasKey && (
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            )}
          </div>
          <p className="text-[12px] text-muted-foreground">{description}</p>
        </div>
        <a
          href={docsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[11px] text-muted-foreground/60 hover:text-muted-foreground flex items-center gap-1 transition-colors"
        >
          Get key
          <ExternalLink className="h-2.5 w-2.5" />
        </a>
      </div>

      {hasKey && !editing ? (
        <div className="flex items-center gap-2">
          <div className="flex-1 rounded-lg bg-background/50 border border-border/30 px-3 py-2 text-[13px] text-muted-foreground font-mono">
            {show ? value : `${value.slice(0, 8)}${"•".repeat(20)}`}
          </div>
          <button
            onClick={() => setShow(!show)}
            className="p-2 rounded-lg hover:bg-accent/50 text-muted-foreground transition-colors"
          >
            {show ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
          </button>
          <button
            onClick={() => setEditing(true)}
            className="text-[11px] text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
          >
            Edit
          </button>
          <button
            onClick={() => {
              onRemove();
              setEditing(false);
            }}
            className="p-2 rounded-lg hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <input
            type={show ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="flex-1 rounded-lg bg-background/50 border border-border/30 px-3 py-2 text-[13px] font-mono placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/30"
            onBlur={() => {
              if (hasKey) setEditing(false);
            }}
          />
          <button
            onClick={() => setShow(!show)}
            className="p-2 rounded-lg hover:bg-accent/50 text-muted-foreground transition-colors"
          >
            {show ? (
              <EyeOff className="h-3.5 w-3.5" />
            ) : (
              <Eye className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      )}
    </div>
  );
}
