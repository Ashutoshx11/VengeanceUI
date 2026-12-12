import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

/** The hands run backwards. */
export interface HistoryIconProps extends React.ComponentProps<"svg"> {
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

export function HistoryIcon({ active = false, size = 24, label, className, ...props }: HistoryIconProps) {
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
      <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path
        d="M12 12V7"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          transform: "rotate(calc(var(--move) * -360deg))",
        }}
      />
      <path
        d="m12 12 4 2"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          transform: "rotate(calc(var(--move) * -30deg))",
        }}
      />
    </svg>
  );
}
