import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

/** Inline message. Shape 4 has 8px corners, so the 12px padding clears them. */
export function Alert({ variant = "default", className, style, ...props }:
  ComponentProps<"div"> & { variant?: "default" | "accent" | "destructive" }) {
  return <div role="alert" data-slot="alert" data-variant={variant} className={cx("fui-frame fui-alert", className)} style={frameVars(4, style)} {...props} />;
}
export const AlertTitle = ({ className, ...p }: ComponentProps<"div">) => <div data-slot="alert-title" className={cx("fui-alert-title", className)} {...p} />;
export const AlertDescription = ({ className, ...p }: ComponentProps<"div">) => <div data-slot="alert-description" className={cx("fui-alert-description", className)} {...p} />;
