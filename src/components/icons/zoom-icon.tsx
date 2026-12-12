import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ZoomIconProps extends React.ComponentProps<"svg"> {
  /** "out" turns the plus into a minus. */
  state?: "in" | "out";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ZoomIcon({ state = "in", size = 24, label, className, ...props }: ZoomIconProps) {
  const out = state === "out";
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
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
      <path d="M8 11h6" />
      <path
        d="M11 8v6"
        className={MOTION}
        style={{ transformOrigin: "11px 11px", opacity: out ? 0 : 1, transform: out ? "rotate(90deg)" : "rotate(0deg)" }}
      />
    </svg>
  );
}
