import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface MessageIconProps extends React.ComponentProps<"svg"> {
  /** "unread" opens the corner for a dot, "typing" shows three pulsing dots. */
  state?: "idle" | "unread" | "typing";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function MessageIcon({ state = "idle", size = 24, label, className, ...props }: MessageIconProps) {
  const unread = state === "unread";
  const typing = state === "typing";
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
      {/* The line ends at the top right corner, so it can pull back to make room for the dot. */}
      <path
        d="M22 9v8a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ strokeDashoffset: unread ? 0.17 : 0 }}
      />
      <circle
        cx="20"
        cy="4.5"
        r="3"
        fill="currentColor"
        stroke="none"
        className={MOTION}
        style={{ transformOrigin: "20px 4.5px", opacity: unread ? 1 : 0, transform: unread ? "scale(1)" : "scale(0)" }}
      />
      {[8, 12, 16].map((x, index) => (
        <g key={x} className={MOTION} style={{ opacity: typing ? 1 : 0 }}>
          <path
            d={`M${x} 11h.01`}
            strokeWidth={2}
            className="animate-pulse"
            style={{
              animationDuration: "1.2s",
              animationDelay: `${index * 200}ms`,
              animationPlayState: typing ? "running" : "paused",
            }}
          />
        </g>
      ))}
    </svg>
  );
}
