import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** Reaches the way it points. */
export interface ArrowIconProps extends React.ComponentProps<"svg"> {
  /** Where the arrow points. */
  direction?: "right" | "left" | "up" | "down";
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

const TURN = { right: 0, down: 90, left: 180, up: -90 } as const;

export function ArrowIcon({ direction = "right", active = false, size = 24, label, className, ...props }: ArrowIconProps) {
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
      data-active={active}
      className={cn("overflow-visible", active ? "[--move:1]" : FOLLOW, className)}
      {...props}
    >
      <g style={{ transformOrigin: "12px 12px", transform: `rotate(${TURN[direction]}deg)` }}>
        <path
          d="M5 12h14"
          className={MOTION}
          style={{ transformOrigin: "5px 12px", transform: "scaleX(calc(1 + var(--move) * 0.107))" }}
        />
        <path d="m12 5 7 7-7 7" className={MOTION} style={{ transform: "translateX(calc(var(--move) * 1.5px))" }} />
      </g>
    </svg>
  );
}
