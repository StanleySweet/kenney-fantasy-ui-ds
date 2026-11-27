import type { CSSProperties } from "react";
// Kenney Fantasy UI Borders (CC0): 32 numbered 48x48 shapes per family.
const prefix = { border: "panel-border", panel: "panel" } as const;
const url = (f: keyof typeof prefix, n: number) => `url(/kenney/${f}/${prefix[f]}-${String(n).padStart(3, "0")}.png)`;
// Smallest 9-slice margin (px in the 48px tile) that keeps each shape intact, measured from the PNGs.
const SLICE = [12,10,14,12,8,14,14,14,16,10,12,12,12,12,12,4,18,18,16,14,22,16,14,14,16,22,18,16,12,16,12,14];
/** Inline vars for a frame: fill silhouette = `panel` family, outline = `border` family. Shape 15 is a plain box, thin enough for controls. */
export const frameVars = (shape: number, style?: CSSProperties): CSSProperties =>
  ({ "--fui-slice": SLICE[shape], "--fui-fill-src": url("panel", shape), "--fui-line-src": url("border", shape), ...style }) as CSSProperties;
export const cx = (...c: (string | false | undefined)[]) => c.filter(Boolean).join(" ");
