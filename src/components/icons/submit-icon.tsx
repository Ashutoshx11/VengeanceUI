import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SubmitIconProps extends React.ComponentProps<"svg"> {
  /** "stop" folds the arrow into a solid square, for a prompt box that is still answering. */
  state?: "send" | "stop";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SubmitIcon({ state = "send", size = 24, label, className, ...props }: SubmitIconProps) {
  const stop = state === "stop";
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
        d="M12 19V5"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: stop ? 0 : 1, strokeDashoffset: stop ? 1 : 0 }}
      />
      <path
        d="m5 12 7-7 7 7"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          opacity: stop ? 0 : 1,
          transform: stop ? "translateY(2px) scale(0.8)" : "translateY(0px) scale(1)",
        }}
      />
      <rect
        x="6"
        y="6"
        width="12"
        height="12"
        rx="2.5"
        fill="currentColor"
        stroke="none"
        className={MOTION}
        style={{ transformOrigin: "12px 12px", opacity: stop ? 1 : 0, transform: stop ? "scale(1)" : "scale(0.7)" }}
      />
    </svg>
  );
}
