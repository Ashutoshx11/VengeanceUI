import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface VolumeIconProps extends React.ComponentProps<"svg"> {
  /** "low" drops the outer wave, "muted" swaps both waves for a cross. */
  state?: "high" | "low" | "muted";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function VolumeIcon({ state = "high", size = 24, label, className, ...props }: VolumeIconProps) {
  const muted = state === "muted";

  // The waves fall back into the speaker.
  const wave = (d: string, shown: boolean) => (
    <path
      d={d}
      className={MOTION}
      style={{ transformOrigin: "11px 12px", opacity: shown ? 1 : 0, transform: shown ? "scale(1)" : "scale(0.8)" }}
    />
  );
  const cross = (d: string, delay: number) => (
    <path
      d={d}
      pathLength={1}
      strokeDasharray={1}
      className={MOTION}
      style={{ opacity: muted ? 1 : 0, strokeDashoffset: muted ? 0 : 1, transitionDelay: muted ? `${delay}ms` : "0ms" }}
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
      <path d="M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z" />
      {wave("M16 9a5 5 0 0 1 0 6", state !== "muted")}
      {wave("M19.364 18.364a9 9 0 0 0 0-12.728", state === "high")}
      {cross("m16.5 9.5 5 5", 60)}
      {cross("m21.5 9.5-5 5", 110)}
    </svg>
  );
}
