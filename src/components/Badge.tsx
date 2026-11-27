import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

export function Badge({ variant = "default", className, style, ...props }:
  ComponentProps<"span"> & { variant?: "default" | "secondary" | "destructive" | "outline" }) {
  return <span data-slot="badge" data-variant={variant} className={cx("fui-frame fui-badge", className)} style={frameVars(15, style)} {...props} />;
}
