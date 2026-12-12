import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The lines run out to the two dots again. */
export interface ShareIconProps extends React.ComponentProps<"svg"> {
  /** Holds the moved pose. Otherwise the icon moves while a parent with the `group` class is hovered or focused. */
  active?: boolean;
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

// Every moving part below multiplies by --move: 0 at rest, 1 while the icon is active.
const FOLLOW = "[--move:0] group-hover:[--move:1] group-focus-visible:[--move:1]";
const MOTION =
  "transition-[transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const REDRAW = {
  transitionDuration: "calc(var(--move) * 650ms)",
  transitionTimingFunction: "linear(0, 78, 209, 333, 419, 450, 426, 358, 263, 163, 77, 20, 1)",
};
const POP = {
  transitionDuration: "calc(var(--move) * 450ms)",
  transitionTimingFunction: "linear(0, -31, -83, -133, -168, -180, -170, -143, -105, -65, -31, -8, 1)",
  transitionDelay: "calc(var(--move) * 100ms)",
};

export function ShareIcon({ active = false, size = 24, label, className, ...props }: ShareIconProps) {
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
      data-active={active}
      className={cn("overflow-visible", active ? "[--move:1]" : FOLLOW, className)}
      {...props}
    >
      <circle cx="6" cy="12" r="3" />
      <path
        d="M8.59 10.49 15.41 6.51"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="M8.59 13.51 15.42 17.49"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <circle
        cx="18"
        cy="5"
        r="3"
        className={MOTION}
        style={{ transformOrigin: "18px 5px", transform: "scale(calc(1 + var(--move) * 0.001))", ...POP }}
      />
      <circle
        cx="18"
        cy="19"
        r="3"
        className={MOTION}
        style={{ transformOrigin: "18px 19px", transform: "scale(calc(1 + var(--move) * 0.001))", ...POP }}
      />
    </svg>
  );
}
