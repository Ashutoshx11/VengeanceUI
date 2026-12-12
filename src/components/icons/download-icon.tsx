import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface DownloadIconProps extends React.ComponentProps<"svg"> {
  /** "loading" drops the arrow into a spinner, "done" draws a check over the tray. */
  state?: "idle" | "loading" | "done";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function DownloadIcon({ state = "idle", size = 24, label, className, ...props }: DownloadIconProps) {
  const loading = state === "loading";
  const done = state === "done";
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
        style={{ opacity: state === "idle" ? 1 : 0, transform: state === "idle" ? "translateY(0px)" : "translateY(3px)" }}
      >
        <path d="M12 15V3" />
        <path d="m7 10 5 5 5-5" />
      </g>
      <path
        d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
        className={MOTION}
        style={{ opacity: loading ? 0 : 1 }}
      />
      {/* Pausing keeps the spinner from jumping while it fades out. */}
      <g className={MOTION} style={{ opacity: loading ? 1 : 0 }}>
        <path
          d="M21 12a9 9 0 1 1-6.219-8.56"
          className="animate-spin motion-reduce:animate-pulse"
          style={{ transformOrigin: "12px 12px", animationPlayState: loading ? "running" : "paused" }}
        />
      </g>
      <path
        d="m7 10 4 4 7-8"
        pathLength={1}
        strokeDasharray={1}
        className={MOTION}
        style={{ opacity: done ? 1 : 0, strokeDashoffset: done ? 0 : 1, transitionDelay: done ? "80ms" : "0ms" }}
      />
    </svg>
  );
}
