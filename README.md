# Fantasy UI design system (React)

A React component library built on [Kenney's **Fantasy UI Borders**](https://kenney.nl/assets/fantasy-ui-borders) (CC0). The pixel-art border tiles are nine-sliced and tinted with CSS `mask-border`, so every frame can be recoloured and resized with the shared tokens.

Behaviour comes from [Radix](https://www.radix-ui.com/) primitives and the component APIs follow [shadcn/ui](https://ui.shadcn.com/) (`variant`/`size` props, compound parts, `asChild`).

```bash
npm install
npm run dev        # http://localhost:5173/        gallery
                   # http://localhost:5173/?scene  Kenney's sample.png recreated with our components
                   # http://localhost:5173/?kitchen every variant x size (what the audit checks)
npm run build
```

## Components

Button, Input, Textarea, Select, Checkbox, Switch, Radio group, Label, Field, Card, Badge, Alert, Toast, Avatar, Progress, Skeleton, Spinner, Separator, Divider, Tabs, Table, Dialog, Dropdown menu, Tooltip, Menu (game-style), ItemSlot, Icon, QuestCard, Inventory, LocationBanner.

Everything is exported from `src/index.ts`. Import it once so the CSS loads.

## Checks

`npm run audit` and the `scripts/behaviour-*.cjs` scripts drive a real browser against the dev server. See [HANDOFF.md](HANDOFF.md) for how the design system is built, what was measured, and what is next.

## Credits and licences

- Fantasy UI Borders (`public/kenney/`) and Board Game Icons (`public/icons/`) by [Kenney](https://kenney.nl), CC0 1.0. Licence files are alongside the assets.
- `public/bg.png` is a heavily blurred colour field derived from Kenney's CC0 preview image.
- Jost typeface via `@fontsource/jost` (SIL OFL 1.1).
- No licence has been chosen yet for the code in this repository.
