import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface AlignIconProps extends React.ComponentProps<"svg"> {
  /** The lines of text slide to the side they line up with. */
  state?: "left" | "center" | "right";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function AlignIcon({ state = "left", size = 24, label, className, ...props }: AlignIconProps) {
  const steps = { left: 0, center: 1, right: 2 }[state];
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
      <path d="M3 5h18" />
      <path d="M3 12h12" className={MOTION} style={{ transform: `translateX(${steps * 3}px)` }} />
      <path d="M3 19h14" className={MOTION} style={{ transform: `translateX(${steps * 2}px)` }} />
    </svg>
  );
}
