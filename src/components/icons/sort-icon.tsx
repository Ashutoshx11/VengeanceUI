import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SortIconProps extends React.ComponentProps<"svg"> {
  /** "ascending" and "descending" lift one arrow and dim the other. */
  state?: "none" | "ascending" | "descending";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SortIcon({ state = "none", size = 24, label, className, ...props }: SortIconProps) {
  const arrow = (direction: "ascending" | "descending", shift: number) => ({
    opacity: state === "none" || state === direction ? 1 : 0.3,
    transform: `translateY(${state === direction ? shift : 0}px)`,
  });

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
      <g className={MOTION} style={arrow("ascending", -1)}>
        <path d="m3 8 4-4 4 4" />
        <path d="M7 4v16" />
      </g>
      <g className={MOTION} style={arrow("descending", 1)}>
        <path d="m21 16-4 4-4-4" />
        <path d="M17 20V4" />
      </g>
    </svg>
  );
}
