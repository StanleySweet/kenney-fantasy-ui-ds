import type { ComponentProps } from "react";
import { Tabs as T } from "radix-ui";
import { cx, frameVars } from "./frames";

export const Tabs = (props: ComponentProps<typeof T.Root>) => <T.Root data-slot="tabs" {...props} />;
export const TabsList = ({ className, ...props }: ComponentProps<typeof T.List>) =>
  <T.List data-slot="tabs-list" className={cx("fui-tabs-list", className)} {...props} />;
export const TabsTrigger = ({ className, style, ...props }: ComponentProps<typeof T.Trigger>) =>
  <T.Trigger data-slot="tabs-trigger" className={cx("fui-frame fui-tabs-trigger", className)} style={frameVars(12, style)} {...props} />;
export const TabsContent = ({ className, ...props }: ComponentProps<typeof T.Content>) =>
  <T.Content data-slot="tabs-content" className={cx("fui-tabs-content", className)} {...props} />;
