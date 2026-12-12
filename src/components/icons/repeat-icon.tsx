import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface RepeatIconProps extends React.ComponentProps<"svg"> {
  /** "one" draws a 1 inside the loop, "off" dims it. */
  state?: "all" | "one" | "off";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function RepeatIcon({ state = "all", size = 24, label, className, ...props }: RepeatIconProps) {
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
      <g className={MOTION} style={{ opacity: state === "off" ? 0.4 : 1 }}>
        <path d="m17 2 4 4-4 4" />
        <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
        <path d="m7 22-4-4 4-4" />
        <path d="M21 13v1a4 4 0 0 1-4 4H3" />
      </g>
      <path
        d="M11 10h1v4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "one" ? 1 : 0, strokeDashoffset: state === "one" ? 0 : 1 }}
      />
    </svg>
  );
}
