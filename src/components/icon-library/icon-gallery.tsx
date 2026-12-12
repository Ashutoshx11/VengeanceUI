"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { CopyIcon } from "@/components/icons/copy-icon";
import { MenuIcon } from "@/components/icons/menu-icon";
import { ICON_CATEGORIES, ICONS, iconHref, iconPoses, iconRegistryName, LOGO_BUNDLE, type IconCategory, type IconItem } from "@/lib/icons-catalog";
import { getShadcnAddCommand } from "@/lib/registry";
import { cn } from "@/lib/utils";
import { CopyCommand, useCopied } from "./copy-command";
import { IconDetails } from "./icon-details";
import { IconGlyph } from "./icon-glyph";

const FILTERS = ["All", ...ICON_CATEGORIES] as const;

export function IconGallery() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState<IconCategory | "All">("All");

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = ICONS.filter((icon) => {
    const text = `${icon.slug} ${icon.componentName} ${iconPoses(icon).join(" ")} ${icon.keywords}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
  const shown = category === "All" ? matches : matches.filter((icon) => icon.category === category);

  return (
    <>
      <div className="flex flex-col gap-3 border-b border-border/70 p-4 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="relative md:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            role="searchbox"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={`Search ${ICONS.length} icons`}
            aria-label="Search icons"
            className="h-10 w-full rounded-md border border-foreground/10 bg-foreground/[0.035] pl-9 pr-10 text-base outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-foreground/30 md:text-sm"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-1 top-1 flex size-8 cursor-pointer items-center justify-center rounded text-muted-foreground hover:text-foreground"
            >
              <MenuIcon state="close" size={16} />
            </button>
          )}
        </div>

        <div role="group" aria-label="Filter by category" className="-mx-1 flex gap-1 overflow-x-auto px-1">
          {FILTERS.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => setCategory(name)}
              aria-pressed={category === name}
              className={cn(
                "flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-md px-3 text-sm transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                category === name ? "bg-foreground/[0.08] text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {name}
              <span className="font-mono text-xs tabular-nums text-muted-foreground">
                {name === "All" ? matches.length : matches.filter((icon) => icon.category === name).length}
              </span>
            </button>
          ))}
        </div>
      </div>

      {category === "Logos" && (
        <div className="flex flex-col gap-3 border-b border-border/70 p-4 md:flex-row md:items-center md:justify-between md:px-8">
          <p className="text-sm text-muted-foreground">
            Logos belong to their brands, and some limit how you can show them. Each file links to the brand&apos;s rules when
            they are public.
          </p>
          <CopyCommand
            command={getShadcnAddCommand(LOGO_BUNDLE)}
            label="Copy the command that installs every logo"
            className="md:max-w-md"
          />
        </div>
      )}

      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "icon" : "icons"}
      </p>

      {shown.length > 0 ? (
        // Each tile draws its right and bottom line; the negative margin tucks the outer ones under the frame.
        <div className="overflow-hidden border-b border-border/70">
          <ul className="-mb-px -mr-px grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {shown.map((icon) => (
              <IconTile key={icon.slug} icon={icon} />
            ))}
          </ul>
        </div>
      ) : (
        <div className="flex min-h-64 flex-col items-center justify-center gap-2 border-b border-border/70 p-8 text-center">
          <p>No icon matches “{query}”{category !== "All" && ` in ${category}`}.</p>
          <p className="text-sm text-muted-foreground">
            You can still animate any two icons with{" "}
            <a href="#icon-swap" className="text-foreground underline underline-offset-4">
              IconSwap
            </a>
            .
          </p>
        </div>
      )}

      {/* Reads the URL, so it renders in the browser while the grid above stays in the static HTML. */}
      <React.Suspense fallback={null}>
        <IconDetails />
      </React.Suspense>
    </>
  );
}

function IconTile({ icon }: { icon: IconItem }) {
  const [index, setIndex] = React.useState(0);
  const [playing, setPlaying] = React.useState(false);
  const [copied, copy] = useCopied();
  const poses = iconPoses(icon);
  const pose = poses[index];

  React.useEffect(() => {
    if (!playing) return;
    const next = () => setIndex((index + 1) % poses.length);
    const timer = setTimeout(next, pose === "loading" ? 1400 : 1000);
    return () => clearTimeout(timer);
  }, [playing, index, pose, poses.length]);

  const start = () => {
    if (icon.movesOnHover) return;
    setIndex(1);
    setPlaying(true);
  };
  const stop = () => {
    setIndex(0);
    setPlaying(false);
  };

  return (
    <li className="group/tile relative border-b border-r border-border/70">
      <button
        type="button"
        onPointerEnter={(event) => event.pointerType === "mouse" && start()}
        onPointerLeave={stop}
        onFocus={(event) => event.currentTarget.matches(":focus-visible") && start()}
        onBlur={stop}
        onClick={() => {
          stop();
          window.history.pushState({ iconDetails: true }, "", iconHref(icon));
        }}
        aria-label={`${icon.componentName} details`}
        className="group flex h-36 w-full cursor-pointer flex-col p-4 text-left transition-colors hover:bg-foreground/[0.03] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring"
      >
        <span className="flex flex-1 items-center justify-center">
          <IconGlyph icon={icon} pose={pose} size={32} />
        </span>
        <span className="flex items-baseline justify-between gap-2 font-mono text-xs">
          <span>{icon.slug}</span>
          <span className="text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
            {icon.movesOnHover ? "hover" : pose}
          </span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => copy(getShadcnAddCommand(iconRegistryName(icon)))}
        aria-label={copied ? "Copied" : `Copy the install command for ${icon.componentName}`}
        title="Copy install command"
        className={cn(
          "absolute right-2 top-2 flex size-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-[color,background-color,opacity] hover:bg-foreground/[0.06] hover:text-foreground focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ring",
          // Always visible on touch screens, where nothing can hover.
          copied ? "text-emerald-500 hover:text-emerald-500" : "[@media(hover:hover)]:opacity-0 group-hover/tile:opacity-100",
        )}
      >
        <CopyIcon state={copied ? "copied" : "idle"} size={16} />
      </button>
    </li>
  );
}
