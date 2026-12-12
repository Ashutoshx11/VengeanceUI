import * as React from "react";
import { cn } from "@/lib/utils";

export interface IconSwapProps extends Omit<React.ComponentProps<"span">, "children"> {
  /** Shows `to` when true and `from` when false. */
  active: boolean;
  /** Icon shown while inactive. Any icon works, e.g. from lucide-react. */
  from: React.ReactNode;
  /** Icon shown while active. */
  to: React.ReactNode;
  /** How the icons trade places. */
  effect?: "scale" | "rotate" | "slide";
  /** Accessible name. Without it the icons are hidden from screen readers. */
  label?: string;
}

const REST = "translateY(0%) rotate(0deg) scale(1)";
// Where `from` goes when it leaves, and where `to` waits before it arrives.
const AWAY = {
  scale: ["translateY(0%) rotate(0deg) scale(0.75)", "translateY(0%) rotate(0deg) scale(0.75)"],
  rotate: ["translateY(0%) rotate(45deg) scale(0.75)", "translateY(0%) rotate(-45deg) scale(0.75)"],
  slide: ["translateY(-25%) rotate(0deg) scale(1)", "translateY(25%) rotate(0deg) scale(1)"],
} as const;

export function IconSwap({ active, from, to, effect = "scale", label, className, ...props }: IconSwapProps) {
  const layer = (icon: React.ReactNode, shown: boolean, away: string) => (
    <span
      className="col-start-1 row-start-1 inline-flex transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none"
      style={{ opacity: shown ? 1 : 0, transform: shown ? REST : away }}
    >
      {icon}
    </span>
  );

  return (
    <span
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-active={active}
      className={cn("inline-grid shrink-0 place-items-center", className)}
      {...props}
    >
      {layer(from, !active, AWAY[effect][0])}
      {layer(to, active, AWAY[effect][1])}
    </span>
  );
}
