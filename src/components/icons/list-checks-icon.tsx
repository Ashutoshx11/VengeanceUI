import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The checks are ticked one after the other. */
export interface ListChecksIconProps extends React.ComponentProps<"svg"> {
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
  "transition-[stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const REDRAW = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 96, 255, 407, 512, 550, 521, 437, 321, 199, 94, 24, 1)",
};
const LATER = {
  transitionDuration: "calc(var(--move) * 500ms)",
  transitionTimingFunction: "linear(0, 96, 255, 407, 512, 550, 521, 437, 321, 199, 94, 24, 1)",
  transitionDelay: "calc(var(--move) * 120ms)",
};

export function ListChecksIcon({ active = false, size = 24, label, className, ...props }: ListChecksIconProps) {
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
      <path d="M13 5h8" />
      <path d="M13 12h8" />
      <path d="M13 19h8" />
      <path
        d="m3 7 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...REDRAW }}
      />
      <path
        d="m3 17 2 2 4-4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: "calc(var(--move) * 0.001px)", ...LATER }}
      />
    </svg>
  );
}
