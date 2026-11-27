import { useState, type CSSProperties } from "react";
import { Button, Icon, Inventory, ItemSlot, LocationBanner, Menu, MenuItem, QuestCard } from "./index";

// Pixel-for-pixel recreation of Kenney's sample.png (918x515), composed from design-system components.
// The components use token defaults; every number below is a sample-specific override.
const at = (left: number, top: number, width?: number, height?: number): CSSProperties => ({ position: "absolute", left, top, width, height });
const vars = (v: Record<string, string>) => v as CSSProperties;
// Kenney's menu text sits 1px lower/right than centred.
const nudge: CSSProperties = { padding: "2px 0 0 2px" };

export function Scene() {
  const [item, setItem] = useState("continue");
  return (
    <div style={{ position: "relative", width: 918, height: 515, margin: "0 auto", overflow: "hidden", background: "var(--fui-bg) url(/bg.png) center / cover" }}>
      <QuestCard title="Quest" action={<Button size="lg" style={{ width: 178, height: 48 }}>Accept quest</Button>}
        style={{ ...at(215, 39, 488, 188), ...vars({ "--fui-quest-pt": "25px", "--fui-quest-gap": "15px", "--fui-quest-lh": "19px", "--fui-quest-title-fs": "19px", "--fui-quest-action-mt": "5px", "--fui-quest-text-w": "400px" }) }}>
        Gather moon apples in the orchard, guarded by wolves. Return for a bountiful reward!
      </QuestCard>

      <Inventory title="Inventory" style={{ ...at(105, 250, 308, 128), ...vars({ "--fui-inv-pt": "19px", "--fui-inv-gap": "13px" }) }}>
        <ItemSlot selected count={3}><Icon name="sword" /></ItemSlot>
        <ItemSlot count={0}><Icon name="book" /></ItemSlot>
        <ItemSlot count={0}><Icon name="crown" /></ItemSlot>
      </Inventory>

      <LocationBanner eyebrow="Location discovered" title="Mystic Vale"
        style={{ ...at(460, 250), ...vars({ "--fui-banner-gap": "25.5px", "--fui-banner-pt": "19px", "--fui-banner-pb": "11px", "--fui-banner-text-gap": "2px", "--fui-banner-title-fs": "27px", "--fui-banner-rule-mt": "-3px" }) }} />

      <Menu value={item} onValueChange={setItem} style={{ ...at(439, 348), ...vars({ "--fui-menu-h": "34px", "--fui-menu-fs": "16px", "--fui-menu-gap": "-3px" }) }}>
        <MenuItem value="continue" style={nudge}>Continue</MenuItem>
        <MenuItem value="new" style={nudge}>New game</MenuItem>
        <MenuItem value="options" style={nudge}>Options</MenuItem>
      </Menu>
    </div>
  );
}
