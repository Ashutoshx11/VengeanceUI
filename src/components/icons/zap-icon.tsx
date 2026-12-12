import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ZapIconProps extends React.ComponentProps<"svg"> {
  /** "on" pops a filled bolt into place. Color it with a text class. */
  state?: "off" | "on";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const BOLT =
  "M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z";

export function ZapIcon({ state = "off", size = 24, label, className, ...props }: ZapIconProps) {
  const on = state === "on";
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
        d={BOLT}
        style={{ visibility: on ? "hidden" : "visible", transition: on ? "visibility 0s linear 350ms" : "none" }}
      />
      <path
        d={BOLT}
        fill="currentColor"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: on ? 1 : 0,
          transform: on ? "scale(1)" : "scale(0.75)",
          ...(on && { transitionDuration: "350ms", transitionTimingFunction: "cubic-bezier(0.34, 1.25, 0.64, 1)" }),
        }}
      />
    </svg>
  );
}
