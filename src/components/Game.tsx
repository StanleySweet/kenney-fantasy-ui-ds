import type { ComponentProps, ReactNode } from "react";
import { Card } from "./Card";
import { cx } from "./frames";

/** Centered announcement: accent title, text, one action. Shape 31. Layout tunable via --fui-quest-* (see ds.css). */
export function QuestCard({ title, action, children, className, ...props }: Omit<ComponentProps<"div">, "title"> & { title: ReactNode; action?: ReactNode }) {
  return (
    <Card shape={31} data-slot="quest-card" className={cx("fui-quest", className)} {...props}>
      <div className="fui-quest-title">{title}</div>
      <p className="fui-quest-text">{children}</p>
      {action && <div className="fui-quest-action">{action}</div>}
    </Card>
  );
}

/** Titled panel for a row of `ItemSlot`s. Shape 26. */
export function Inventory({ title, children, className, ...props }: Omit<ComponentProps<"div">, "title"> & { title: ReactNode }) {
  return (
    <Card shape={26} data-slot="inventory" className={cx("fui-inventory", className)} {...props}>
      <div className="fui-inventory-title">{title}</div>
      <div className="fui-inventory-slots">{children}</div>
    </Card>
  );
}

const rule = "/kenney/divider-fade/divider-fade-003.png";
/** Translucent band with a small heading, flanked by Kenney's fading ornament dividers. */
export function LocationBanner({ eyebrow, title, className, ...props }: Omit<ComponentProps<"div">, "title"> & { eyebrow: ReactNode; title: ReactNode }) {
  return (
    <div data-slot="location-banner" className={cx("fui-banner", className)} {...props}>
      <img draggable={false} alt="" src={rule} className="fui-banner-rule" />
      <div className="fui-banner-text">
        <div className="fui-banner-eyebrow">{eyebrow}</div>
        <div className="fui-banner-title">{title}</div>
      </div>
      <img draggable={false} alt="" src={rule} className="fui-banner-rule fui-banner-rule-flip" />
    </div>
  );
}
