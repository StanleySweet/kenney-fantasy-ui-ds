import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

/** Inventory-style tile: shape 7. `selected` flips it to the white highlight; `count` shows a badge. */
export function ItemSlot({ selected, count, className, style, children, ...props }:
  ComponentProps<"button"> & { selected?: boolean; count?: number }) {
  return (
    <button type="button" data-slot="item-slot" aria-pressed={selected} data-selected={selected || undefined}
      className={cx("fui-frame fui-slot", className)} style={frameVars(7, style)} {...props}>
      {children}
      {count !== undefined && <span className="fui-slot-count">{count}</span>}
    </button>
  );
}
