import type { ComponentProps } from "react";
import { Progress as P, Separator as S } from "radix-ui";
import { cx, frameVars } from "./frames";

export function Progress({ value = 0, variant, className, style, ...props }:
  ComponentProps<typeof P.Root> & { variant?: "danger" }) {
  return (
    <P.Root data-slot="progress" data-variant={variant} value={value} className={cx("fui-frame fui-progress", className)} style={frameVars(15, style)} {...props}>
      <P.Indicator className="fui-progress-indicator" style={{ width: `${value ?? 0}%` }} />
    </P.Root>
  );
}

export function Separator({ orientation = "horizontal", decorative = true, className, ...props }: ComponentProps<typeof S.Root>) {
  return <S.Root data-slot="separator" orientation={orientation} decorative={decorative} className={cx("fui-separator", className)} {...props} />;
}
