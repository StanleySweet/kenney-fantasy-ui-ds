import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

/** shadcn Table API. The frame (shape 14, same as Card; its 12px corners set the padding) lives on a wrapper; the inner div scrolls horizontally so the frame stays put. */
export function Table({ className, ...props }: ComponentProps<"table">) {
  return (
    <div data-slot="table-container" className="fui-frame fui-table-frame" style={frameVars(14)}>
      <div className="fui-table-scroll"><table data-slot="table" className={cx("fui-table", className)} {...props} /></div>
    </div>
  );
}
export const TableHeader = ({ className, ...p }: ComponentProps<"thead">) => <thead data-slot="table-header" className={cx("fui-thead", className)} {...p} />;
export const TableBody = (p: ComponentProps<"tbody">) => <tbody data-slot="table-body" {...p} />;
export const TableFooter = ({ className, ...p }: ComponentProps<"tfoot">) => <tfoot data-slot="table-footer" className={cx("fui-tfoot", className)} {...p} />;
/** `data-state="selected"` highlights the row. */
export const TableRow = (p: ComponentProps<"tr">) => <tr data-slot="table-row" {...p} />;
export const TableHead = (p: ComponentProps<"th">) => <th data-slot="table-head" {...p} />;
export const TableCell = (p: ComponentProps<"td">) => <td data-slot="table-cell" {...p} />;
export const TableCaption = (p: ComponentProps<"caption">) => <caption data-slot="table-caption" {...p} />;
