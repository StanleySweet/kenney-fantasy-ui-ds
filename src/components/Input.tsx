import type { ComponentProps } from "react";
import { cx, frameVars } from "./frames";

// A bare <input> can't host pseudo-elements, so the frame lives on a wrapper:
// `className`/`style` go to the wrapper, everything else to the <input>.
export function Input({ className, style, ...props }: ComponentProps<"input">) {
  return (
    <span data-slot="input" className={cx("fui-frame fui-input", className)} style={frameVars(12, style)}>
      <input {...props} />
    </span>
  );
}
