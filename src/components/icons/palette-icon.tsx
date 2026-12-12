import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The dabs of paint swell in turn. */
export interface PaletteIconProps extends React.ComponentProps<"svg"> {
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

const DABS = [
  [6.5, 12.5],
  [8.5, 7.5],
  [13.5, 6.5],
  [17.5, 10.5],
] as const;

// One-shot motion without keyframes: the value only changes by a thousandth, and the easing multiplies that on the way.
// The time is also tied to --move, so nothing plays when the pointer leaves.
const SWELL = {
  transitionDuration: "calc(var(--move) * 450ms)",
  transitionTimingFunction: "linear(0, 61, 162, 259, 326, 350, 331, 278, 205, 127, 60, 15, 1)",
};

export function PaletteIcon({ active = false, size = 24, label, className, ...props }: PaletteIconProps) {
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
      <path d="M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z" />
      {DABS.map(([cx, cy], index) => (
        <circle
          key={cx}
          cx={cx}
          cy={cy}
          r=".5"
          fill="currentColor"
          className={MOTION}
          style={{
            transformOrigin: `${cx}px ${cy}px`,
            transform: "scale(calc(1 + var(--move) * 0.001))",
            ...SWELL,
            transitionDelay: `calc(var(--move) * ${index * 80}ms)`,
          }}
        />
      ))}
    </svg>
  );
}
