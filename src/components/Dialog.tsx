import type { ComponentProps } from "react";
import { Dialog as D } from "radix-ui";
import { Button } from "./Button";
import { cx, frameVars } from "./frames";

export const Dialog = D.Root;
export const DialogTrigger = D.Trigger;
export const DialogClose = D.Close;

export function DialogContent({ shape = 14, showCloseButton = true, className, style, children, ...props }:
  ComponentProps<typeof D.Content> & { shape?: number; showCloseButton?: boolean }) {
  return (
    <D.Portal>
      <D.Overlay data-slot="dialog-overlay" className="fui-overlay" />
      <D.Content data-slot="dialog-content" className={cx("fui-frame fui-dialog", className)} style={frameVars(shape, style)} {...props}>
        {children}
        {showCloseButton && (
          <D.Close asChild>
            <Button variant="ghost" size="icon-sm" className="fui-dialog-close" aria-label="Close">×</Button>
          </D.Close>
        )}
      </D.Content>
    </D.Portal>
  );
}
export const DialogHeader = ({ className, ...p }: ComponentProps<"div">) => <div data-slot="dialog-header" className={cx("fui-dialog-header", className)} {...p} />;
export const DialogFooter = ({ className, ...p }: ComponentProps<"div">) => <div data-slot="dialog-footer" className={cx("fui-dialog-footer", className)} {...p} />;
export const DialogTitle = ({ className, ...p }: ComponentProps<typeof D.Title>) => <D.Title data-slot="dialog-title" className={cx("fui-dialog-title", className)} {...p} />;
export const DialogDescription = ({ className, ...p }: ComponentProps<typeof D.Description>) => <D.Description data-slot="dialog-description" className={cx("fui-dialog-description", className)} {...p} />;
