import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cx, frameVars } from "./frames";

export interface ButtonProps extends ComponentProps<"button"> {
  variant?: "default" | "secondary" | "outline" | "destructive" | "ghost" | "link";
  size?: "xs" | "sm" | "default" | "lg" | "icon" | "icon-sm";
  /** Render the child element (e.g. <a>) instead of a <button>. */
  asChild?: boolean;
  /** Kenney shape 0-31. Defaults: 9 (outline: 10), or the plain box 15 for xs/sm (too small for corners). */
  shape?: number;
}

export function Button({ variant = "default", size = "default", asChild, shape, className, style, type, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp data-slot="button" data-variant={variant} data-size={size} type={asChild ? type : (type ?? "button")}
    className={cx("fui-frame fui-button", className)} style={frameVars(shape ?? (size === "xs" || size === "sm" ? 15 : variant === "outline" ? 10 : 9), style)} {...props} />;
}
