import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The prompt steps forward and the cursor blinks. */
export interface TerminalIconProps extends React.ComponentProps<"svg"> {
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
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const BLINK = {
  transitionDuration: "calc(var(--move) * 650ms)",
  transitionTimingFunction: "linear(0, 131, 348, 555, 698, 750, 710, 596, 438, 272, 128, 33, 1)",
};

export function TerminalIcon({ active = false, size = 24, label, className, ...props }: TerminalIconProps) {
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
      <path d="m4 17 6-6-6-6" className={MOTION} style={{ transform: "translateX(calc(var(--move) * 1.2px))" }} />
      <path d="M12 19h8" className={MOTION} style={{ opacity: "calc(1 - var(--move) * 0.001)", ...BLINK }} />
    </svg>
  );
}
