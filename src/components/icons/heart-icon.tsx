import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface HeartIconProps extends React.ComponentProps<"svg"> {
  /** "liked" pops a filled heart out from the middle. Color it with a text class. */
  state?: "off" | "liked";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const HEART =
  "M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5";

export function HeartIcon({ state = "off", size = 24, label, className, ...props }: HeartIconProps) {
  const liked = state === "liked";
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
      {/* The outline leaves once the filled heart covers it, so see-through colors stay even. */}
      <path
        d={HEART}
        style={{ visibility: liked ? "hidden" : "visible", transition: liked ? "visibility 0s linear 350ms" : "none" }}
      />
      <path
        d={HEART}
        fill="currentColor"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: liked ? 1 : 0,
          transform: liked ? "scale(1)" : "scale(0.75)",
          // Past 1 and back, so it lands with a small bounce.
          ...(liked && { transitionDuration: "350ms", transitionTimingFunction: "cubic-bezier(0.34, 1.25, 0.64, 1)" }),
        }}
      />
    </svg>
  );
}
