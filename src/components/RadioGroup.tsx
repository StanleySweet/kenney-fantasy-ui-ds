import type { ComponentProps } from "react";
import { RadioGroup as R } from "radix-ui";
import { cx, frameVars } from "./frames";

export const RadioGroup = ({ className, ...p }: ComponentProps<typeof R.Root>) => <R.Root data-slot="radio-group" className={cx("fui-radio-group", className)} {...p} />;
/** Square mark like Checkbox, with a filled inner square when selected. */
export const RadioGroupItem = ({ className, style, ...p }: ComponentProps<typeof R.Item>) =>
  <R.Item data-slot="radio-group-item" className={cx("fui-frame fui-radio", className)} style={frameVars(15, style)} {...p}>
    <R.Indicator className="fui-radio-dot" />
  </R.Item>;
