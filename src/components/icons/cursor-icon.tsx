import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** Presses down and the click lines follow. */
export interface CursorIconProps extends React.ComponentProps<"svg"> {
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
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 96, 255, 407, 512, 550, 521, 437, 321, 199, 94, 24, 1)",
};
const PRESS = {
  transitionDuration: "calc(var(--move) * 450ms)",
  transitionTimingFunction: "linear(0, -16, -42, -67, -84, -90, -85, -72, -53, -33, -15, -4, 1)",
};

export function CursorIcon({ active = false, size = 24, label, className, ...props }: CursorIconProps) {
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
      <path
        d="m12 6 2-1.9"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="m5.1 8-2.9-.8"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="m6 12-1.9 2"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="M8 5.1l-.8-2.9"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="M9.037 9.69a.498.498 0 0 1 .653-.653l11 4.5a.5.5 0 0 1-.074.949l-4.349 1.041a1 1 0 0 0-.74.739l-1.04 4.35a.5.5 0 0 1-.95.074z"
        className={MOTION}
        style={{
          transformOrigin: "9px 9px",
          transform: "scale(calc(1 + var(--move) * 0.001))",
          ...PRESS,
        }}
      />
    </svg>
  );
}
