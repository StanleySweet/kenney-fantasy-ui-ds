import type { ComponentProps } from "react";
import { DropdownMenu as D } from "radix-ui";
import { CheckMark } from "./Select";
import { cx, frameVars } from "./frames";

export const DropdownMenu = D.Root;
export const DropdownMenuTrigger = D.Trigger;
export const DropdownMenuGroup = D.Group;

export function DropdownMenuContent({ className, style, sideOffset = 4, ...props }: ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Content data-slot="dropdown-menu-content" sideOffset={sideOffset} className={cx("fui-frame fui-popup fui-popup-menu", className)} style={frameVars(4, style)} {...props} />
    </D.Portal>
  );
}
export const DropdownMenuItem = ({ className, ...p }: ComponentProps<typeof D.Item>) => <D.Item data-slot="dropdown-menu-item" className={cx("fui-item", className)} {...p} />;
export const DropdownMenuCheckboxItem = ({ className, children, ...p }: ComponentProps<typeof D.CheckboxItem>) =>
  <D.CheckboxItem data-slot="dropdown-menu-checkbox-item" className={cx("fui-item", className)} {...p}>
    {children}<D.ItemIndicator className="fui-item-mark"><CheckMark /></D.ItemIndicator>
  </D.CheckboxItem>;
export const DropdownMenuLabel = ({ className, ...p }: ComponentProps<typeof D.Label>) => <D.Label className={cx("fui-popup-label", className)} {...p} />;
export const DropdownMenuSeparator = ({ className, ...p }: ComponentProps<typeof D.Separator>) => <D.Separator className={cx("fui-popup-sep", className)} {...p} />;
