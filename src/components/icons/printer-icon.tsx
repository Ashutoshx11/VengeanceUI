import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The sheet is pulled in and slides back out. */
export interface PrinterIconProps extends React.ComponentProps<"svg"> {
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
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const FEED = {
  transitionDuration: "calc(var(--move) * 750ms)",
  transitionTimingFunction: "linear(0, 609, 1624, 2592, 3258, 3500, 3312, 2781, 2046, 1268, 599, 154, 1)",
};

export function PrinterIcon({ active = false, size = 24, label, className, ...props }: PrinterIconProps) {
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
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <path d="M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6" />
      <path d="M6 14h12" />
      {/* The frame starts at the slot, so the sheet stays hidden until it is out. */}
      <svg y="14" width="24" height="10" viewBox="0 14 24 10" overflow="hidden">
        <path
          d="M18 14v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-7"
          className={MOTION}
          style={{
            transform: "translateY(calc(var(--move) * -0.001px))",
            ...FEED,
          }}
        />
      </svg>
    </svg>
  );
}
