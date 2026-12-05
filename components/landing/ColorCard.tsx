"use client";

// A post with a colour picker. Picking a colour swaps the site's accent
// (--ditto) everywhere on the page, the way a school's brand colour does in
// the app. The page goes back to the default when you leave it.

import { useEffect, useState, type ReactNode } from "react";

const DEFAULT = "#453a8b";

const SWATCHES = [
  { name: "Ditto", hex: DEFAULT },
  { name: "Forest", hex: "#2f6b4f" },
  { name: "Crimson", hex: "#a3243b" },
  { name: "Navy", hex: "#1f3a6b" },
  { name: "Rust", hex: "#b4501b" },
  { name: "Teal", hex: "#1d6a72" },
];

function channels(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Sets the accent and a lighter tint of it (for dark backgrounds). */
function apply(hex: string) {
  const rgb = channels(hex);
  const tint = rgb.map((c) => Math.round(c + (255 - c) * 0.55));
  const root = document.documentElement.style;
  root.setProperty("--ditto-rgb", rgb.join(" "));
  root.setProperty("--ditto-tint-rgb", tint.join(" "));
}

function reset() {
  const root = document.documentElement.style;
  root.removeProperty("--ditto-rgb");
  root.removeProperty("--ditto-tint-rgb");
}

export default function ColorCard({ header, className }: { header: ReactNode; className: string }) {
  const [color, setColor] = useState(DEFAULT);

  useEffect(() => {
    if (color === DEFAULT) reset();
    else apply(color);
  }, [color]);

  useEffect(() => reset, []);

  const custom = !SWATCHES.some((s) => s.hex === color);

  return (
    <div className={`${className} bg-manila p-5`}>
      {header}
      <p className="mt-4 font-plex text-[0.95rem] leading-[1.55] text-chalk">
        New school colours are in. Pick one and see how it looks.
      </p>

      <div className="mt-5 flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Accent colour">
        {SWATCHES.map((s) => (
          <button
            key={s.hex}
            type="button"
            role="radio"
            aria-checked={color === s.hex}
            aria-label={s.name}
            title={s.name}
            onClick={() => setColor(s.hex)}
            className={`h-7 w-7 border border-chalk/25 ${
              color === s.hex ? "ring-2 ring-chalk ring-offset-2 ring-offset-manila" : ""
            }`}
            style={{ backgroundColor: s.hex }}
          />
        ))}
        <label
          title="Custom colour"
          className={`relative flex h-7 w-7 cursor-pointer items-center justify-center border border-chalk/25 bg-[conic-gradient(from_0deg,#e23,#f90,#ee2,#3c5,#29e,#a3e,#e23)] ${
            custom ? "ring-2 ring-chalk ring-offset-2 ring-offset-manila" : ""
          }`}
        >
          <span className="sr-only">Custom colour</span>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </label>
      </div>

      <div className="mt-5 flex items-center gap-3">
        <span className="bg-ditto px-3 py-1.5 font-marginalia text-[0.6875rem] uppercase tracking-[0.16em] text-manila">
          Post
        </span>
        <span className="font-marginalia text-[0.75rem] uppercase tracking-[0.08em] text-chalk/70">{color}</span>
      </div>
    </div>
  );
}
