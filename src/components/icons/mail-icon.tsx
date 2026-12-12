import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface MailIconProps extends React.ComponentProps<"svg"> {
  /** "open" lifts the flap of the envelope. */
  state?: "closed" | "open";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

export function MailIcon({ state = "closed", size = 24, label, className, ...props }: MailIconProps) {
  const open = state === "open";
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
      <path d="M2 10v8a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-8" />
      <path
        d="M2 10V6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4"
        className={MOTION}
        style={{ transformOrigin: "12px 10px", opacity: open ? 0 : 1, transform: open ? "scaleY(0.5)" : "scaleY(1)" }}
      />
      <path
        d="M2 10a2 2 0 0 1 .8-1.6l8-6a2 2 0 0 1 2.4 0l8 6A2 2 0 0 1 22 10"
        className={MOTION}
        style={{ transformOrigin: "12px 10px", opacity: open ? 1 : 0, transform: open ? "scaleY(1)" : "scaleY(0.3)" }}
      />
      <path
        d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"
        className={MOTION}
        style={{ transform: open ? "translateY(3px)" : "translateY(0px)" }}
      />
    </svg>
  );
}
