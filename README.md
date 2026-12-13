# 2D Parallax Background System

Multi-layer parallax background system for 2D side-scrolling platformers.  
Eliminates the classic "running on a treadmill / moving wallpaper" effect by applying correct camera-relative scroll factors per depth layer.

## Why This Fixes the Treadmill Problem

The treadmill feel comes from **uniform pixel velocity** across all visual elements. Human vision uses motion parallax as a depth cue: farther objects subtend a smaller angular velocity as the camera translates.

By assigning `scrollFactor < 1` to distant layers:
- Sky moves at `300 * 0.05 = 15 px/s`
- Gameplay layer moves at `300 px/s`
- Foreground moves at `300 * 1.25 = 375 px/s`

That 20× velocity ratio is what the visual system interprets as real depth.

**Acceptance test**: Move the camera 300 px right over 1 second.  
Sky shifts ~15 px, gameplay 300 px, foreground ~375 px.  
A before/after screenshot must show **non-uniform** pixel displacement across layers.

## Features

- N-layer support (recommended 5–7)
- Independent horizontal + vertical scroll factors
- Seamless horizontal tiling with modulo wrapping (handles negative camera positions)
- Frustum culling / batched draws
- Deterministic update order: input → camera → layer offsets → draw
- Debug mode (layer boundaries, freeze camera, live factor display)
- Ready-to-use implementations for **Godot 4**, **Unity 2D**, and **Canvas2D**

## Repository Structure

```
2d-parallax-background/
├── README.md
├── MASTER_PROMPT.md          # Full specification + acceptance criteria
├── godot/
│   ├── parallax_layer.gd
│   └── parallax_background.gd
├── unity/
│   ├── ParallaxLayer.cs
│   └── ParallaxBackground.cs
├── web/
│   └── parallax.js
├── docs/
│   └── ASSET_CHECKLIST.md
└── assets/                   # Place your layer PNGs here
    └── (bg_00_sky.png, bg_01_buildings.png, ...)
```

## Quick Start

### Godot 4
1. Copy `godot/parallax_layer.gd` and `godot/parallax_background.gd` into your project.
2. Attach `ParallaxBackground` to a Node2D.
3. Assign your Camera2D path and add `ParallaxLayer` children (or configure the exported array).
4. Drop textures named `bg_00_sky.png` … into the project.

### Unity 2D
1. Add the two C# scripts to your project.
2. Attach `ParallaxBackground` to an empty GameObject.
3. Assign the camera transform and fill the `layers` array with sprites + factors.
4. For true tiling of narrow sprites, set `SpriteRenderer.drawMode = SpriteDrawMode.Tiled` or use a repeating material.

### Web / Canvas2D
```js
import { ParallaxBackground, STREET_LAYERS } from './web/parallax.js';

const canvas = document.getElementById('game');
const bg = new ParallaxBackground(canvas, STREET_LAYERS);
// In your loop:
bg.setCamera(player.x, player.y);
bg.draw();
```

## Default Scroll Factor Table (1920×1080 street scene)

| Layer              | scrollFactor | verticalFactor | yOffset |
|--------------------|--------------|----------------|---------|
| sky                | 0.05         | 0.02           | 0       |
| buildings          | 0.15         | 0.10           | 0       |
| shops              | 0.40         | 0.30           | 120     |
| poles              | 0.75         | 0.55           | 200     |
| road (gameplay)    | 1.00         | 1.00           | 480     |
| foreground         | 1.25         | 1.20           | 560     |

## Asset Pipeline

See [docs/ASSET_CHECKLIST.md](docs/ASSET_CHECKLIST.md) for the complete preparation checklist.

**Naming convention** (zero-padded so sort order = draw order):
```
bg_00_sky.png
bg_01_buildings.png
bg_02_shops.png
bg_03_poles.png
bg_04_road.png
bg_05_foreground.png
```

All layers must share the **same width** for seamless tiling. Height may vary. Export with transparency (PNG or WebP).

## License

MIT – free for commercial and non-commercial use. Attribution appreciated but not required.
