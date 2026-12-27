import type { CSSProperties, ReactNode } from "react";

import type { Niva } from "@/data/types";
import { cn } from "@/lib/utils";

export function levelStyle(niva: Niva): CSSProperties {
  return { "--level": niva.farg } as CSSProperties;
}

/** Färgmärke som alltid skriver ut färgens namn i text. */
export function LevelBadge({
  niva,
  prefix,
  size = "md",
  outline = false,
}: {
  niva: Niva;
  prefix?: ReactNode;
  size?: "sm" | "md" | "lg";
  outline?: boolean;
}) {
  return (
    <span
      style={levelStyle(niva)}
      className={cn(
        "level-ink inline-flex items-center gap-2 rounded-full border font-semibold",
        outline ? "level-edge bg-card" : "level-soft border-transparent",
        size === "sm" && "px-2.5 py-0.5 text-xs",
        size === "md" && "px-3 py-1 text-sm",
        size === "lg" && "px-4 py-1.5 text-base",
      )}
    >
      <span
        aria-hidden
        className={cn("level-dot shrink-0 rounded-full", size === "lg" ? "size-3" : "size-2.5")}
      />
      <span>
        {prefix ? <span className="font-medium">{prefix} </span> : null}
        {niva.namn}
      </span>
    </span>
  );
}

export function Pips({ poang, max = 3 }: { poang: number; max?: number }) {
  return (
    <span aria-hidden className="inline-flex items-center gap-1">
      {Array.from({ length: max }, (_, i) => (
        <span
          key={i}
          className={cn(
            "size-2.5 rounded-full border border-primary/50",
            i < poang ? "bg-primary/70" : "bg-transparent",
          )}
        />
      ))}
    </span>
  );
}

export function PreliminartBadge() {
  return (
    <span className="inline-flex items-center rounded-full border border-dashed border-input bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
      Preliminärt betyg
    </span>
  );
}
