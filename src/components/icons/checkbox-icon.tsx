import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface CheckboxIconProps extends React.ComponentProps<"svg"> {
  /** "checked" draws a check, "mixed" draws a dash for a partly selected list. */
  state?: "unchecked" | "checked" | "mixed";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function CheckboxIcon({ state = "unchecked", size = 24, label, className, ...props }: CheckboxIconProps) {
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
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path
        d="m8 12 2.5 2.5L16 9"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "checked" ? 1 : 0, strokeDashoffset: state === "checked" ? 0 : 1 }}
      />
      <path
        d="M8 12h8"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: state === "mixed" ? 1 : 0, strokeDashoffset: state === "mixed" ? 0 : 1 }}
      />
    </svg>
  );
}
