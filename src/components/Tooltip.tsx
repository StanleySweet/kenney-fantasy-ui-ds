import type { ComponentProps } from "react";
import { Tooltip as T } from "radix-ui";
import { cx, frameVars } from "./frames";

export const TooltipProvider = ({ delayDuration = 200, ...p }: ComponentProps<typeof T.Provider>) => <T.Provider delayDuration={delayDuration} {...p} />;
export const Tooltip = T.Root;
export const TooltipTrigger = T.Trigger;
/** Too small for ornate corners: plain box (shape 15), xs height. */
export function TooltipContent({ className, style, sideOffset = 6, children, ...props }: ComponentProps<typeof T.Content>) {
  return (
    <T.Portal>
      <T.Content data-slot="tooltip-content" sideOffset={sideOffset} className={cx("fui-frame fui-tooltip", className)} style={frameVars(15, style)} {...props}>{children}</T.Content>
    </T.Portal>
  );
}
