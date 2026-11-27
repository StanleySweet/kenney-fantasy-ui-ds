import type { ComponentProps } from "react";
import { cx } from "./frames";

/** Placeholder block: set width/height with className or style (default height 16). */
export const Skeleton = ({ className, ...p }: ComponentProps<"div">) => <div aria-hidden="true" data-slot="skeleton" className={cx("fui-skeleton", className)} {...p} />;

/** Stepped (8-frame) spinner. sm 12, default 16, lg 24. */
export function Spinner({ size = "default", className, ...props }: ComponentProps<"span"> & { size?: "sm" | "default" | "lg" }) {
  return <span role="status" aria-label="Loading" data-slot="spinner" data-size={size} className={cx("fui-spinner", className)} {...props} />;
}
