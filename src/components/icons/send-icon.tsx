import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SendIconProps extends React.ComponentProps<"svg"> {
  /** "sent" flies the paper plane off and draws a check. */
  state?: "idle" | "sent";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SendIcon({ state = "idle", size = 24, label, className, ...props }: SendIconProps) {
  const sent = state === "sent";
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
      <g
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: sent ? 0 : 1,
          transform: sent ? "translate(5px, -5px) scale(0.8)" : "translate(0px, 0px) scale(1)",
        }}
      >
        <path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" />
        <path d="m21.854 2.147-10.94 10.939" />
      </g>
      <path
        d="m4 12 5 5L20 6"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: sent ? 1 : 0, strokeDashoffset: sent ? 0 : 1, transitionDelay: sent ? "100ms" : "0ms" }}
      />
    </svg>
  );
}
