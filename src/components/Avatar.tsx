import type { ComponentProps } from "react";
import { Avatar as A } from "radix-ui";
import { cx, frameVars } from "./frames";

/** Square framed avatar. Sizes follow the control heights: sm 28, default 32, lg 40. */
export function Avatar({ size = "default", className, style, ...props }: ComponentProps<typeof A.Root> & { size?: "sm" | "default" | "lg" }) {
  return <A.Root data-slot="avatar" data-size={size} className={cx("fui-frame fui-avatar", className)} style={frameVars(15, style)} {...props} />;
}
export const AvatarImage = ({ className, ...p }: ComponentProps<typeof A.Image>) => <A.Image data-slot="avatar-image" className={cx("fui-avatar-image", className)} {...p} />;
export const AvatarFallback = ({ className, ...p }: ComponentProps<typeof A.Fallback>) => <A.Fallback data-slot="avatar-fallback" className={cx("fui-avatar-fallback", className)} {...p} />;
