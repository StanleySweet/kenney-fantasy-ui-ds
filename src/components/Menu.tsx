import { createContext, useContext, useRef, type ComponentProps, type KeyboardEvent } from "react";
import { cx, frameVars } from "./frames";

const Ctx = createContext<{ value: string; select: (v: string) => void }>({ value: "", select: () => {} });

/** Vertical menu: exactly one entry is selected (outlined + white text). Selection follows hover, focus and Up/Down; click or Enter activates via the item's own `onClick`. */
export function Menu({ value, onValueChange, className, children, ...props }:
  Omit<ComponentProps<"div">, "onChange"> & { value: string; onValueChange: (v: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const items = Array.from(ref.current!.querySelectorAll<HTMLElement>("[role=menuitem]"));
    const i = items.indexOf(document.activeElement as HTMLElement);
    items[(i + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length].focus();
  };
  return (
    <Ctx.Provider value={{ value, select: onValueChange }}>
      <div ref={ref} role="menu" data-slot="menu" onKeyDown={onKeyDown} className={cx("fui-menu", className)} {...props}>{children}</div>
    </Ctx.Provider>
  );
}

export function MenuItem({ value, className, style, onMouseEnter, onFocus, ...props }: ComponentProps<"button"> & { value: string }) {
  const ctx = useContext(Ctx);
  const selected = ctx.value === value;
  return (
    <button type="button" role="menuitem" data-slot="menu-item" data-selected={selected || undefined} tabIndex={selected ? 0 : -1}
      className={cx("fui-frame fui-menu-item", className)} style={frameVars(10, style)}
      onMouseEnter={(e) => { ctx.select(value); onMouseEnter?.(e); }}
      onFocus={(e) => { ctx.select(value); onFocus?.(e); }} {...props} />
  );
}
