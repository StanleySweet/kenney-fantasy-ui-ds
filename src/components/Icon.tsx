import type { ComponentProps } from "react";
import { cx } from "./frames";

// Kenney "Board Game Icons" (CC0), white glyphs on a 64px canvas; tinted with currentColor via a mask.
const FILES = { sword: "sword", book: "book_open", crown: "crown_b" } as const;
export type IconName = keyof typeof FILES;

export function Icon({ name, className, style, ...props }: ComponentProps<"span"> & { name: IconName }) {
  return <span aria-hidden data-slot="icon" className={cx("fui-icon", className)}
    style={{ "--icon": `url(/icons/${FILES[name]}.png)`, ...style } as React.CSSProperties} {...props} />;
}
