import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface StarIconProps extends React.ComponentProps<"svg"> {
  /** "starred" spins a filled star into place. Color it with a text class. */
  state?: "off" | "starred";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const STAR =
  "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z";

export function StarIcon({ state = "off", size = 24, label, className, ...props }: StarIconProps) {
  const starred = state === "starred";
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
      {/* The outline leaves once the filled shape covers it, so see-through colors stay even. */}
      <path
        d={STAR}
        style={{ visibility: starred ? "hidden" : "visible", transition: starred ? "visibility 0s linear 350ms" : "none" }}
      />
      <path
        d={STAR}
        fill="currentColor"
        className={MOTION}
        style={{
          transformOrigin: "12px 12.5px",
          opacity: starred ? 1 : 0,
          transform: starred ? "rotate(0deg) scale(1)" : "rotate(-36deg) scale(0.75)",
          ...(starred && { transitionDuration: "350ms", transitionTimingFunction: "cubic-bezier(0.34, 1.25, 0.64, 1)" }),
        }}
      />
    </svg>
  );
}
