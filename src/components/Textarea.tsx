import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

// Like Input: the frame is on a wrapper (className and style go there); everything else goes to the textarea.
export function Textarea({ className, style, rows = 3, ...props }: ComponentProps<"textarea">) {
  return (
    <span data-slot="textarea" className={cx("fui-frame fui-textarea", className)} style={frameVars(12, style)}>
      <textarea rows={rows} {...props} />
    </span>
  );
}
