import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface PlayIconProps extends React.ComponentProps<"svg"> {
  /** "pause" folds the triangle away and parts two bars from the middle. */
  state?: "play" | "pause";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function PlayIcon({ state = "play", size = 24, label, className, ...props }: PlayIconProps) {
  const pause = state === "pause";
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
      <path
        d="M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", opacity: pause ? 0 : 1, transform: pause ? "scale(0.8)" : "scale(1)" }}
      />
      <rect
        x="5"
        y="3"
        width="5"
        height="18"
        rx="1"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: pause ? 1 : 0,
          transform: pause ? "translateX(0px) scaleY(1)" : "translateX(2px) scaleY(0.8)",
        }}
      />
      <rect
        x="14"
        y="3"
        width="5"
        height="18"
        rx="1"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: pause ? 1 : 0,
          transform: pause ? "translateX(0px) scaleY(1)" : "translateX(-2px) scaleY(0.8)",
        }}
      />
    </svg>
  );
}
