import * as React from "react";
import { cn } from "@/lib/utils";

// Shape from Lucide (ISC and MIT): https://lucide.dev/license

export interface ChevronIconProps extends React.ComponentProps<"svg"> {
  /** Where the chevron points. Opposite directions fold through a flat line. */
  direction?: "down" | "up" | "left" | "right";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-transform duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// Each direction is a turn of the whole icon plus the way its two arms fold.
const POSES = {
  down: { turn: 0, fold: 0 },
  up: { turn: 0, fold: 90 },
  right: { turn: -90, fold: 0 },
  left: { turn: -90, fold: 90 },
} as const;

export function ChevronIcon({ direction = "down", size = 24, label, className, ...props }: ChevronIconProps) {
  const { turn, fold } = POSES[direction];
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
      data-direction={direction}
      className={cn("overflow-visible", className)}
      {...props}
    >
      <g className={MOTION} style={{ transformOrigin: "12px 12px", transform: `rotate(${turn}deg)` }}>
        <path
          d="m6 9 6 6"
          className={MOTION}
          style={{ transformOrigin: "9px 12px", transform: `rotate(${-fold}deg)` }}
        />
        <path
          d="m12 15 6-6"
          className={MOTION}
          style={{ transformOrigin: "15px 12px", transform: `rotate(${fold}deg)` }}
        />
      </g>
    </svg>
  );
}
