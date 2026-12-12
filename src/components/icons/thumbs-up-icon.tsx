import * as React from "react";
import { cn } from "@/lib/utils";

// Shapes from Lucide (ISC and MIT): https://lucide.dev/license

export interface ThumbsUpIconProps extends React.ComponentProps<"svg"> {
  /** "liked" tips the thumb back and forth once and fills it. Flip it with `-scale-y-100` for a thumbs down. */
  state?: "off" | "liked";
  /** Width and height in pixels. */
  size?: number;
  /** Accessible name. Without it the icon is hidden from screen readers. */
  label?: string;
}

const MOTION =
  "transition-[opacity,transform] duration-[250ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";

const THUMB =
  "M15 5.88 14 10h5.83a2 2 0 0 1 1.92 2.56l-2.33 8A2 2 0 0 1 17.5 22H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2h2.76a2 2 0 0 0 1.79-1.11L12 2a3.13 3.13 0 0 1 3 3.88Z";
// Back, forward and upright, as multiples of the 0.1deg the thumb turns. It needs no keyframes.
const TIP = "linear(0, -31, -55, -65, -59, -40, -15, 7, 19, 21, 16, 9, 4, 1)";

export function ThumbsUpIcon({ state = "off", size = 24, label, className, ...props }: ThumbsUpIconProps) {
  const liked = state === "liked";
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
          transformOrigin: "5px 21px",
          transform: liked ? "rotate(0.1deg)" : "rotate(0deg)",
          ...(liked && { transitionDuration: "500ms", transitionTimingFunction: TIP }),
        }}
      >
        <path d={THUMB} />
        <path d="M7 10v12" />
        <path d={THUMB} fill="currentColor" stroke="none" className={MOTION} style={{ opacity: liked ? 1 : 0 }} />
      </g>
    </svg>
  );
}
