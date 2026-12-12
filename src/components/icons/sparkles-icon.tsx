import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SparklesIconProps extends React.ComponentProps<"svg"> {
  /** "thinking" turns the big star and lets the sparks twinkle in turn. */
  state?: "idle" | "thinking";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SparklesIcon({ state = "idle", size = 24, label, className, ...props }: SparklesIconProps) {
  const thinking = state === "thinking";
  const twinkle = thinking ? "animate-pulse" : undefined;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-state={state}
      className={cn("overflow-visible", className)}
      {...props}
    >
      <path
        d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          transform: thinking ? "rotate(90deg) scale(0.9)" : "rotate(0deg) scale(1)",
          transitionDuration: "500ms",
        }}
      />
      <path d="M20 2v4M22 4h-4" className={twinkle} style={{ animationDuration: "1.2s" }} />
      <circle cx="4" cy="20" r="2" className={twinkle} style={{ animationDuration: "1.2s", animationDelay: "600ms" }} />
    </svg>
  );
}
