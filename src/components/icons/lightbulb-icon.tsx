import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface LightbulbIconProps extends React.ComponentProps<"svg"> {
  /** "on" lights the bulb and sends out short rays. */
  state?: "off" | "on";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const GLASS =
  "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5";

export function LightbulbIcon({ state = "off", size = 24, label, className, ...props }: LightbulbIconProps) {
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
      <path d={GLASS} />
      <path d={GLASS} fill="currentColor" stroke="none" className={MOTION} style={{ opacity: on ? 0.3 : 0 }} />
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      {["M3 8H2", "M21 8h1", "m4.5 3.5-.9-.6", "m19.5 3.5.9-.6"].map((d) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeDasharray={1}
          className={MOTION}
          style={{ opacity: on ? 1 : 0, strokeDashoffset: on ? 0 : 1, transitionDelay: on ? "60ms" : "0ms" }}
        />
      ))}
    </svg>
  );
}
