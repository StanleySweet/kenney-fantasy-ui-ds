// 6 variants (0-5); `fade` uses the fading-edge family.
export function Divider({ variant = 0, fade = false }: { variant?: number; fade?: boolean }) {
  const dir = fade ? "divider-fade" : "divider";
  return <img draggable={false} className="fui-divider" alt="" role="presentation"
    src={`/kenney/${dir}/${dir}-${String(variant).padStart(3, "0")}.png`} />;
}
