import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface StatusIconProps extends React.ComponentProps<"svg"> {
  /** One ring for every state: it opens into a spinner, then closes around a check or a cross. */
  state?: "idle" | "loading" | "success" | "error";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const DRAW =
  "transition-[opacity,stroke-dashoffset,stroke-dasharray] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function StatusIcon({ state = "idle", size = 24, label, className, ...props }: StatusIconProps) {
  const loading = state === "loading";
  // Into loading the rings trade places at once; out of it, after the spinner has closed.
  const swap = loading ? "none" : "visibility 0s linear 250ms";

  const mark = (d: string, shown: boolean, delay: number) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={DRAW}
      style={{ opacity: shown ? 1 : 0, strokeDashoffset: shown ? 0 : 1, transitionDelay: shown ? `${delay}ms` : "0ms" }}
    />
  );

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
      {/* The spinner pauses where it stopped and closes into a full ring. */}
      <g
        className={cn("animate-spin", loading ? "motion-reduce:animate-pulse" : "motion-reduce:animate-none")}
        style={{
          transformOrigin: "12px 12px",
          animationPlayState: loading ? "running" : "paused",
          visibility: loading ? "visible" : "hidden",
          transition: swap,
        }}
      >
        <circle
          cx="12"
          cy="12"
          r="10"
          pathLength={1}
          className={DRAW}
          style={{ strokeDasharray: loading ? "0.7 0.3" : "1 0" }}
        />
      </g>
      {/* Then this still ring takes over. Browsers draw anything with an animation a little soft. */}
      <circle cx="12" cy="12" r="10" style={{ visibility: loading ? "hidden" : "visible", transition: swap }} />
      {mark("m8 12 2.5 2.5L16 9", state === "success", 80)}
      {mark("m9 9 6 6", state === "error", 80)}
      {mark("m15 9-6 6", state === "error", 140)}
    </svg>
  );
}
