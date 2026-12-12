import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface RefreshIconProps extends React.ComponentProps<"svg"> {
  /** "loading" spins the arrows, "done" swaps them for a check. */
  state?: "idle" | "loading" | "done";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function RefreshIcon({ state = "idle", size = 24, label, className, ...props }: RefreshIconProps) {
  const loading = state === "loading";
  const done = state === "done";
  const arrows = (
    <>
      <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" />
      <path d="M21 3v5h-5" />
      <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" />
      <path d="M8 16H3v5" />
    </>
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
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: state === "idle" ? 1 : 0,
          transform: done ? "scale(0.8)" : "scale(1)",
        }}
      >
        {arrows}
      </g>
      {/* A second copy does the spinning and pauses as it fades, so the first is always upright. */}
      <g className={MOTION} style={{ opacity: loading ? 1 : 0 }}>
        <g
          className="animate-spin motion-reduce:animate-pulse"
          style={{ transformOrigin: "12px 12px", animationPlayState: loading ? "running" : "paused" }}
        >
          {arrows}
        </g>
      </g>
      <path
        d="m4 12 5 5L20 6"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: done ? 1 : 0, strokeDashoffset: done ? 0 : 1, transitionDelay: done ? "80ms" : "0ms" }}
      />
    </svg>
  );
}
