import type { ComponentProps } from "react";
import { Select as S } from "radix-ui";
import { cx, frameVars } from "./frames";

export const Chevron = () => <svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 3l4 4 4-4" /></svg>;
export const CheckMark = () => <svg viewBox="0 0 10 10" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M1 5.5 4 8.5 9 1.5" /></svg>;

export const Select = S.Root;
export const SelectValue = S.Value;
export const SelectGroup = S.Group;

/** Same height, padding and frame as an Input. */
export function SelectTrigger({ className, style, children, ...props }: ComponentProps<typeof S.Trigger>) {
  return (
    <S.Trigger data-slot="select-trigger" className={cx("fui-frame fui-select-trigger", className)} style={frameVars(12, style)} {...props}>
      {children}<S.Icon className="fui-chevron"><Chevron /></S.Icon>
    </S.Trigger>
  );
}
/** Popups use shape 4 (8px corners) with 8px padding, so lists stay compact. */
export function SelectContent({ className, style, children, ...props }: ComponentProps<typeof S.Content>) {
  return (
    <S.Portal>
      <S.Content data-slot="select-content" position="popper" sideOffset={4} className={cx("fui-frame fui-popup", className)} style={frameVars(4, style)} {...props}>
        <S.Viewport className="fui-popup-viewport">{children}</S.Viewport>
      </S.Content>
    </S.Portal>
  );
}
export const SelectItem = ({ className, children, ...p }: ComponentProps<typeof S.Item>) =>
  <S.Item data-slot="select-item" className={cx("fui-item", className)} {...p}>
    <S.ItemText>{children}</S.ItemText><S.ItemIndicator className="fui-item-mark"><CheckMark /></S.ItemIndicator>
  </S.Item>;
export const SelectLabel = ({ className, ...p }: ComponentProps<typeof S.Label>) => <S.Label className={cx("fui-popup-label", className)} {...p} />;
export const SelectSeparator = ({ className, ...p }: ComponentProps<typeof S.Separator>) => <S.Separator className={cx("fui-popup-sep", className)} {...p} />;
