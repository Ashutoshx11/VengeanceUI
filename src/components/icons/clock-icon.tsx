import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** An hour passes: the long hand goes all the way round and the short one moves up. */
export interface ClockIconProps extends React.ComponentProps<"svg"> {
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
  "transition-transform duration-[800ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function ClockIcon({ active = false, size = 24, label, className, ...props }: ClockIconProps) {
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
      <circle cx="12" cy="12" r="10" />
      <path
        d="M12 12V6"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", transform: "rotate(calc(var(--move) * 360deg))" }}
      />
      <path
        d="m12 12 4 2"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", transform: "rotate(calc(var(--move) * 30deg))" }}
      />
    </svg>
  );
}
