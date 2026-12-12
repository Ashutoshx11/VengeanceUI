import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface PhoneIconProps extends React.ComponentProps<"svg"> {
  /** "ringing" shakes the handset and adds sound lines, "ended" lays it down. */
  state?: "idle" | "ringing" | "ended";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform,stroke-dashoffset] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

// A quick shake that settles, as multiples of the 0.1deg the handset turns. It needs no keyframes.
const SHAKE = "linear(0, 42, 30, -25, -45, -20, 22, 38, 18, -18, -28, -10, 11, 17, 6, -6, -7, -2, 2, 1)";

export function PhoneIcon({ state = "idle", size = 24, label, className, ...props }: PhoneIconProps) {
  const ringing = state === "ringing";

  const wave = (d: string, delay: number) => (
    <path
      d={d}
      className={MOTION}
      style={{
        transformOrigin: "9px 15px",
        opacity: ringing ? 1 : 0,
        transform: ringing ? "scale(1)" : "scale(0.8)",
        transitionDelay: ringing ? `${delay}ms` : "0ms",
      }}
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
      <path
        d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
        className={MOTION}
        style={{
          transformOrigin: "12px 12px",
          // Laid flat the handset is wider than the icon, so it also shrinks a little.
          transform: `rotate(${{ idle: 0, ringing: 0.1, ended: 135 }[state]}deg) scale(${state === "ended" ? 0.88 : 1})`,
          ...(ringing && { transitionDuration: "700ms", transitionTimingFunction: SHAKE }),
        }}
      />
      {wave("M13 6a5 5 0 0 1 5 5", 80)}
      {wave("M13 2a9 9 0 0 1 9 9", 160)}
    </svg>
  );
}
