import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

/** `shape` picks one of the 32 Kenney borders (0-31); big-corner shapes get proportionally more padding. */
export function Card({ shape = 14, className, style, ...props }: ComponentProps<"div"> & { shape?: number }) {
  return <div data-slot="card" className={cx("fui-frame fui-card", className)} style={frameVars(shape, style)} {...props} />;
}
const part = (slot: string, cls: string) =>
  function Part({ className, ...props }: ComponentProps<"div">) {
    return <div data-slot={slot} className={cx(cls, className)} {...props} />;
  };
export const CardHeader = part("card-header", "fui-card-header");
export const CardTitle = part("card-title", "fui-card-title");
export const CardDescription = part("card-description", "fui-card-description");
export const CardAction = part("card-action", "fui-card-action");
export const CardContent = part("card-content", "fui-card-content");
export const CardFooter = part("card-footer", "fui-card-footer");
