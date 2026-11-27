import { useSyncExternalStore, type ReactNode } from "react";
import { Toast as T } from "radix-ui";
import { Button } from "./Button";
import { frameVars } from "./frames";

type Item = { id: number; title?: ReactNode; description?: ReactNode; variant?: "default" | "accent" | "destructive"; duration?: number };

// Tiny module-level store so `toast()` can be called from anywhere (event handlers, non-React code).
let items: Item[] = [];
let nextId = 0;
const subs = new Set<() => void>();
const emit = () => subs.forEach((f) => f());
const subscribe = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
const snapshot = () => items;

/** Show a toast. Returns its id. `duration` is in ms (default 5000). */
export function toast(t: Omit<Item, "id">) {
  const id = ++nextId;
  items = [...items, { id, ...t }];
  emit();
  return id;
}
export function dismissToast(id: number) {
  items = items.filter((i) => i.id !== id);
  emit();
}

/** Mount once near the app root. */
export function Toaster() {
  const list = useSyncExternalStore(subscribe, snapshot, snapshot);
  return (
    <T.Provider swipeDirection="right">
      {list.map((t) => (
        <T.Root key={t.id} data-slot="toast" data-variant={t.variant ?? "default"} duration={t.duration ?? 5000}
          className="fui-frame fui-toast" style={frameVars(4)} onOpenChange={(open) => { if (!open) dismissToast(t.id); }}>
          <div className="fui-toast-body">
            {t.title && <T.Title className="fui-alert-title">{t.title}</T.Title>}
            {t.description && <T.Description className="fui-alert-description">{t.description}</T.Description>}
          </div>
          <T.Close asChild><Button variant="ghost" size="icon-sm" aria-label="Dismiss">×</Button></T.Close>
        </T.Root>
      ))}
      <T.Viewport className="fui-toast-viewport" label="Notifications (F8)" />
    </T.Provider>
  );
}
