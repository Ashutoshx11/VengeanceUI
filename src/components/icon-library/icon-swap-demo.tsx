"use client";

import * as React from "react";
import { Bookmark, BookmarkCheck, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { IconSwap, type IconSwapProps } from "@/components/icons/icon-swap";

const DEMOS: Required<Pick<IconSwapProps, "effect" | "from" | "to">>[] = [
  { effect: "scale", from: <Bookmark size={32} strokeWidth={1.5} />, to: <BookmarkCheck size={32} strokeWidth={1.5} /> },
  { effect: "rotate", from: <Mic size={32} strokeWidth={1.5} />, to: <MicOff size={32} strokeWidth={1.5} /> },
  { effect: "slide", from: <Volume2 size={32} strokeWidth={1.5} />, to: <VolumeX size={32} strokeWidth={1.5} /> },
];

export function IconSwapDemo() {
  return (
    <div className="grid grid-cols-3 divide-x divide-border/70 border-b border-border/70">
      {DEMOS.map((demo) => (
        <SwapTile key={demo.effect} {...demo} />
      ))}
    </div>
  );
}

function SwapTile(demo: (typeof DEMOS)[number]) {
  const [active, setActive] = React.useState(false);

  return (
    <button
      type="button"
      onClick={() => setActive(!active)}
      aria-label={`Play the ${demo.effect} effect`}
      className="flex h-40 cursor-pointer flex-col items-center p-4 transition-colors hover:bg-foreground/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
    >
      <span className="flex flex-1 items-center">
        <IconSwap active={active} {...demo} />
      </span>
      <span className="font-mono text-xs text-muted-foreground">{demo.effect}</span>
    </button>
  );
}
