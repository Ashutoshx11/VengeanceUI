import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The knobs slide to new places. */
export interface SlidersIconProps extends React.ComponentProps<"svg"> {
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
  "transition-[transform,stroke-dashoffset] duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const ROWS = [
  { y: 5, knob: 14, left: 7, right: 7, shift: -4 },
  { y: 12, knob: 8, left: 5, right: 9, shift: 3 },
  { y: 19, knob: 16, left: 9, right: 5, shift: -3 },
];

export function SlidersIcon({ active = false, size = 24, label, className, ...props }: SlidersIconProps) {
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
      {ROWS.map(({ y, knob, left, right, shift }) => (
        <React.Fragment key={y}>
          {/* Both ends of the track show as much line as the knob leaves them. */}
          <path
            d={`M3 ${y}h18`}
            pathLength={18}
            strokeDasharray={18}
            className={MOTION}
            style={{ strokeDashoffset: `calc(${18 - left}px - var(--move) * ${shift}px)` }}
          />
          <path
            d={`M21 ${y}H3`}
            pathLength={18}
            strokeDasharray={18}
            className={MOTION}
            style={{ strokeDashoffset: `calc(${18 - right}px + var(--move) * ${shift}px)` }}
          />
          <path
            d={`M${knob} ${y - 2}v4`}
            className={MOTION}
            style={{ transform: `translateX(calc(var(--move) * ${shift}px))` }}
          />
        </React.Fragment>
      ))}
    </svg>
  );
}
