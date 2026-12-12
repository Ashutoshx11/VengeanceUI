"use client";

import * as React from "react";
import { CopyIcon } from "@/components/icons/copy-icon";
import { REGISTRY_BASE_URL } from "@/lib/registry";
import { cn } from "@/lib/utils";

/** Copies text and reports it for two seconds. */
export function useCopied() {
  const [copied, setCopied] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout>>(undefined);

  React.useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return;
    }
    clearTimeout(timer.current);
    setCopied(true);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return [copied, copy] as const;
}

/** A one-line install command that copies when clicked. The long registry address is shortened on screen only. */
export function CopyCommand({ command, label, className }: { command: string; label: string; className?: string }) {
  const [copied, copy] = useCopied();

  return (
    <button
      type="button"
      onClick={() => copy(command)}
      aria-label={copied ? "Copied" : label}
      title={command}
      className={cn(
        "group flex h-11 w-full min-w-0 cursor-pointer items-center gap-3 rounded-md border border-foreground/10 bg-foreground/[0.035] pl-4 pr-3 text-left font-mono text-sm transition-colors hover:border-foreground/25 hover:bg-foreground/[0.06] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        className,
      )}
    >
      <span aria-hidden className="select-none text-muted-foreground">$</span>
      <span className="min-w-0 flex-1 truncate">{command.replace(REGISTRY_BASE_URL, "…")}</span>
      <CopyIcon
        state={copied ? "copied" : "idle"}
        size={16}
        className={cn("shrink-0", copied ? "text-emerald-500" : "text-muted-foreground group-hover:text-foreground")}
      />
    </button>
  );
}
