import { useId, type ReactNode } from "react";
import { Label } from "./Controls";
import { cx } from "./frames";

type ControlProps = { id: string; "aria-describedby"?: string; "aria-invalid"?: true };

/**
 * Label + control + hint + error, wired for accessibility. The control is a render prop so it receives the
 * generated `id`, `aria-describedby` and `aria-invalid`:
 *   <Field label="Name" error={err}>{(p) => <Input {...p} />}</Field>
 */
export function Field({ label, description, error, children, className }: {
  label: ReactNode; description?: ReactNode; error?: ReactNode; children: (props: ControlProps) => ReactNode; className?: string;
}) {
  const id = useId();
  const dId = description ? `${id}-d` : undefined;
  const eId = error ? `${id}-e` : undefined;
  return (
    <div data-slot="field" className={cx("fui-field", className)}>
      <Label htmlFor={id}>{label}</Label>
      {children({ id, "aria-describedby": [dId, eId].filter(Boolean).join(" ") || undefined, "aria-invalid": error ? true : undefined })}
      {description && <div id={dId} className="fui-field-description">{description}</div>}
      {error && <div id={eId} role="alert" className="fui-field-error">{error}</div>}
    </div>
  );
}
