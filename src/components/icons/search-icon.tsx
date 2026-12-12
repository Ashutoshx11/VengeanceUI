import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SearchIconProps extends React.ComponentProps<"svg"> {
  /** "close" shrinks the lens away while the handle grows into an X. */
  state?: "search" | "close";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset,stroke-dasharray] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SearchIcon({ state = "search", size = 24, label, className, ...props }: SearchIconProps) {
  const close = state === "close";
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
      data-state={state}
      className={cn("overflow-visible", className)}
      {...props}
    >
      <circle
        cx="11"
        cy="11"
        r="8"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", opacity: close ? 0 : 1, transform: close ? "scale(0.3)" : "scale(1)" }}
      />
      {/* One long line. As a handle only its lower end shows. */}
      <path
        d="M21 21 6 6"
        pathLength={15}
        className={MOTION}
        style={{ strokeDasharray: close ? "12 15" : "4.34 15", strokeDashoffset: close ? -3 : 0 }}
      />
      <path
        d="M18 6 6 18"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: close ? 1 : 0, strokeDashoffset: close ? 0 : 1, transitionDelay: close ? "60ms" : "0ms" }}
      />
    </svg>
  );
}
