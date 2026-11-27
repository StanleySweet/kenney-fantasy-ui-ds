# Handoff

State of the project and what to know before continuing.

## How the frames work

- Kenney ships 32 numbered 48x48 shapes in several families. We use **Panel** (`panel/panel-NNN.png`, filled) and **Border** (`border/panel-border-NNN.png`, outline only).
- A frame (`.fui-frame`) is two masked layers: `::before` = Panel art tinted by `--fui-fill`, `::after` = Border art tinted by `--fui-line`. Either can be `transparent`. The art's own transparent gap shows the background, which is what gives Kenney's sample its look. Kenney's panels are one solid colour (near-black), not a bright outline.
- `frameVars(shape, style)` in `src/components/frames.ts` sets `--fui-slice`, `--fui-fill-src`, `--fui-line-src`. `SLICE[]` is the **measured** minimum nine-slice margin per shape (4 to 22px). Using too small a slice cuts the corner ornaments.
- Shapes in use: buttons 9 (outline 10; xs/sm use the plain box 15), inputs/selects/textarea/tabs 12, cards/dialog/table 14, popups/alerts/toasts 4, tooltip/checkbox/switch/radio/progress/badge/avatar 15, QuestCard 31, Inventory 26, ItemSlot 7, Menu item 10.
- Ornate corners need padding >= slice, so large surfaces use constant 24px padding (largest corner is 22px).

## Scales (src/ds.css `:root`)

Heights 20/24/28/32/40, horizontal padding 8/12/16/20, type 12/14/15/17/24, spacing 4/8/12/16/24. Every component takes its size from these. Nothing hard-codes its own. `--fui-scale` is 1 (2px lines, as in Kenney's sample); only integers are crisp.

## Kenney sample recreation (`/?scene`, `src/Scene.tsx`)

Built from `QuestCard`, `Inventory`, `LocationBanner`, `Menu`, `ItemSlot`. The sample is 918x515. Facts measured from its pixels: quest panel Panel 31 at (215,39) 488x188; inventory Panel 26 at (105,250) 308x128; accept button Panel 9 white at (370,156) 178x48; slots Panel 7 at x=160/230/300, 58px; Continue is Border 10, 70% white; dividers `divider-fade-003` at x=460 and 740; New game/Options are **dark** text; font is Futura-like (Jost); count digits have a thick dark text outline. Scene-only numbers are CSS-variable overrides in `Scene.tsx`, so component defaults stay on the token scales. Match is about 7.8/255 mean channel difference against the original.

## Verification tooling (`scripts/`, run against `npm run dev`)

Needs Microsoft Edge or Chrome (`BROWSER_PATH`, default is the Windows Edge path) and `BASE_URL` (default `http://localhost:5173`).

- `npm run audit` loads `/?kitchen` and checks heights, paddings, gaps, font sizes, corner clearance, a11y wiring, etc. Exits non-zero on drift.
- `scripts/behaviour-overlays.cjs`: select, tooltip, dropdown, radio, textarea interactions.
- `scripts/behaviour-feedback.cjs`: field validation, toasts, avatar fallback.
- `scripts/shot-scene.cjs` + `scripts/compare-boxes.cjs`: screenshot `/?scene` and diff text/frame boxes against Kenney's `sample.png` (download it from the Kenney page and set `SAMPLE`).
- Known test caveat: "tooltip hides on leave" fails if the pointer teleports; a realistic mouse path closes it.

## Gotchas

- Radix `SelectLabel` must be inside `SelectGroup`.
- `Input`/`Textarea` frames live on a wrapper (pseudo-elements can't sit on inputs). `className`/`style` go to the wrapper.
- Global `user-select: none` is deliberate (game-style UI); inputs are exempt. Text can't be copied.
- Unselected `Menu` entries are dark (as in the sample), so they are faint on dark backgrounds. Override `--fui-menu-idle`.
- Only Chrome/Edge tested (`mask-border` support elsewhere is unverified).
- No git history before this repo's first commit.

## Next

Tier 2: Pagination, Accordion/Collapsible, Slider, Breadcrumb, Drawer/Sheet, Alert dialog, Combobox/Command, Scroll area, Date picker. Tier 3: carousel, chart, sidebar, context menu, OTP input. Also: input/select size variants, narrow-width review, toast stacking limit, a licence for the code, CI that runs the audit.
