import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface CartIconProps extends React.ComponentProps<"svg"> {
  /** "added" rolls the cart forward and back while a check draws in the basket. */
  state?: "idle" | "added";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// Forward and back, as multiples of the 0.001px the cart moves. It needs no keyframes.
const ROLL = "linear(0, 209, 557, 889, 1117, 1200, 1136, 953, 701, 435, 205, 53, 1)";

export function CartIcon({ state = "idle", size = 24, label, className, ...props }: CartIconProps) {
  const added = state === "added";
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
          transform: added ? "translateX(0.001px)" : "translateX(0px)",
          ...(added && { transitionDuration: "500ms", transitionTimingFunction: ROLL }),
        }}
      >
        <path d="m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18" />
        <path d="M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25" />
        <circle cx="18" cy="20" r="2" />
        <circle cx="8" cy="20" r="2" />
        <path
          d="m10.75 9.5 1.75 1.75L16 7.75"
          pathLength={1}
          strokeDasharray={1}
          className={MOTION}
          style={{ opacity: added ? 1 : 0, strokeDashoffset: added ? 0 : 1, transitionDelay: added ? "120ms" : "0ms" }}
        />
      </g>
    </svg>
  );
}
