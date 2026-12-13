# Asset Preparation Checklist

Use this checklist every time you convert a single background illustration into a multi-layer parallax set.

## Required Steps

- [ ] **Cut the original single image** into 5–7 PNGs, each with transparency where needed (sky, mid-ground props, foreground elements, etc.).
- [ ] **Identical width**: All layers must share the same width (e.g. 1920 px) so horizontal tiling wraps seamlessly. Height may vary per layer.
- [ ] **Naming convention** (zero-padded so lexical sort = draw order):
  ```
  bg_00_sky.png
  bg_01_buildings.png
  bg_02_shops.png
  bg_03_poles.png
  bg_04_road.png
  bg_05_foreground.png
  ```
- [ ] **Transparency preserved**: Export as PNG-24 or WebP with alpha. Avoid JPEG.
- [ ] **File size targets**:
  - Web: < 500 KB per layer
  - Desktop / console: < 2 MB per layer
- [ ] **Seam verification**: Tile the layer twice horizontally in an image editor and inspect the join pixel column. Fix any seams before shipping.
- [ ] **Depth ordering**: Lower number = farther away (drawn first). Higher number = closer / foreground.

## Optional / Advanced

- [ ] **AI-assisted layering**: Run a depth-estimation model (e.g. Depth Anything) + segmentation (SAM) to auto-generate candidate depth masks, then hand-clean edges in Krita / Photoshop / Affinity.
- [ ] **Tint / color grading**: Keep layers neutral; apply runtime tint in the engine so you can adjust mood without re-exporting.
- [ ] **Vertical parallax readiness**: Leave enough transparent padding at top/bottom of each layer so vertical camera movement does not reveal empty space.
- [ ] **Mipmaps / compression**: For Unity/Godot, enable appropriate texture compression and generate mipmaps if the camera can zoom.

## Recommended Layer Count for a Street Scene

| Index | Content              | Suggested scrollFactor |
|-------|----------------------|------------------------|
| 00    | Sky / distant haze   | 0.05                   |
| 01    | Far buildings / hills| 0.15                   |
| 02    | Mid shops / walls    | 0.40                   |
| 03    | Poles / street props | 0.75                   |
| 04    | Road / gameplay floor| 1.00                   |
| 05    | Foreground grass / railings | 1.25            |

## Why Width Must Match

If layers have different widths, the modulo wrap calculation produces visible gaps or overlaps when the camera moves. Keeping a common tile width guarantees that `floor(cameraX * factor / tileW)` produces continuous coverage for every layer.
