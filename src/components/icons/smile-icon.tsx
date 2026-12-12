import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface SmileIconProps extends React.ComponentProps<"svg"> {
  /** "neutral" flattens the mouth, "sad" turns it down. */
  state?: "happy" | "neutral" | "sad";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function SmileIcon({ state = "happy", size = 24, label, className, ...props }: SmileIconProps) {
  const mouth = (d: string, when: typeof state, flat: string) => (
    <path
      d={d}
      className={MOTION}
      style={{
        transformOrigin: "12px 15.5px",
        opacity: state === when ? 1 : 0,
        transform: state === when ? "scaleY(1)" : flat,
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
      <circle cx="12" cy="12" r="10" />
      <path d="M9 10V9" />
      <path d="M15 10V9" />
      {mouth("M16.472 15a6 6 0 0 1-8.943 0", "happy", "scaleY(0.2)")}
      {mouth("M8 15.5h8", "neutral", "scaleY(1)")}
      {mouth("M9 16a5 5 0 0 1 6 0", "sad", "scaleY(0.2)")}
    </svg>
  );
}
