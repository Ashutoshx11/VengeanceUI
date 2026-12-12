import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface PlugIconProps extends React.ComponentProps<"svg"> {
  /** "disconnected" pulls the two halves apart and shows the pins. */
  state?: "connected" | "disconnected";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function PlugIcon({ state = "connected", size = 24, label, className, ...props }: PlugIconProps) {
  const apart = state === "disconnected";

  const cable = (d: string) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ strokeDashoffset: apart ? 0.5 : 0 }}
    />
  );
  const pin = (d: string) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ opacity: apart ? 1 : 0, strokeDashoffset: apart ? 0 : 1 }}
    />
  );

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
      {cable("m2 22 6-6")}
      {cable("m22 2-6 6")}
      <g className={MOTION} style={{ transform: apart ? "translate(0px, 0px)" : "translate(3px, -3px)" }}>
        <path d="M6.3 20.3a2.4 2.4 0 0 0 3.4 0L12 18l-6-6-2.3 2.3a2.4 2.4 0 0 0 0 3.4Z" />
        {pin("M7.5 13.5 10 11")}
        {pin("M10.5 16.5 13 14")}
      </g>
      <g className={MOTION} style={{ transform: apart ? "translate(0px, 0px)" : "translate(-3px, 3px)" }}>
        <path d="m18 12 2.3-2.3a2.4 2.4 0 0 0 0-3.4l-2.6-2.6a2.4 2.4 0 0 0-3.4 0L12 6" />
        {/* Once the halves meet, the other half already draws this edge. */}
        <path d="m12 6 6 6" className={MOTION} style={{ opacity: apart ? 1 : 0 }} />
      </g>
    </svg>
  );
}
