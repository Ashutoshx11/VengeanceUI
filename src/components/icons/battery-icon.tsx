import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface BatteryIconProps extends React.ComponentProps<"svg"> {
  /** Bars rise and fall with the charge, and "charging" swaps them for a bolt. */
  state?: "full" | "half" | "low" | "charging";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function BatteryIcon({ state = "full", size = 24, label, className, ...props }: BatteryIconProps) {
  const charging = state === "charging";
  const bars = { full: 3, half: 2, low: 1, charging: 0 }[state];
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
      <rect x="2" y="6" width="16" height="12" rx="2" />
      <path d="M22 14v-4" />
      {[6, 10, 14].map((x, index) => (
        <path
          key={x}
          d={`M${x} 10v4`}
          className={MOTION}
          style={{
            transformOrigin: `${x}px 12px`,
            opacity: index < bars ? 1 : 0,
            transform: index < bars ? "scaleY(1)" : "scaleY(0)",
          }}
        />
      ))}
      <path
        d="m10.75 9-2 3h2.5l-2 3"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: charging ? 1 : 0, strokeDashoffset: charging ? 0 : 1, transitionDelay: charging ? "60ms" : "0ms" }}
      />
    </svg>
  );
}
