import type { ComponentProps } from "react";
import { Checkbox as C, Label as L, Switch as S } from "radix-ui";
import { cx, frameVars } from "./frames";

export const Label = ({ className, ...props }: ComponentProps<typeof L.Root>) =>
  <L.Root data-slot="label" className={cx("fui-label", className)} {...props} />;

export function Checkbox({ className, style, checked, ...props }: ComponentProps<typeof C.Root>) {
  return (
    <C.Root data-slot="checkbox" checked={checked} className={cx("fui-frame fui-checkbox", className)} style={frameVars(15, style)} {...props}>
      <C.Indicator>
        <svg viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d={checked === "indeterminate" ? "M1 5h8" : "M1 5.5 4 8.5 9 1.5"} />
        </svg>
      </C.Indicator>
    </C.Root>
  );
}

export const Switch = ({ className, style, ...props }: ComponentProps<typeof S.Root>) =>
  <S.Root data-slot="switch" className={cx("fui-frame fui-switch", className)} style={frameVars(15, style)} {...props}>
    <S.Thumb className="fui-switch-thumb" />
  </S.Root>;
