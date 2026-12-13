# Master Prompt + Spec for Parallax Background in a 2D Side-Scroller

**Role**: You are a senior 2D game rendering engineer.

**Task**: Replace a single flat background image in a side-scrolling platformer with a proper multi-layer parallax background system that eliminates the "running on a treadmill / moving wallpaper" effect.

## Hard Requirements

1. **Layer model**. The system must support N layers (minimum 3, recommended 5–7). Each layer has:
   - texture
   - scrollFactor (float, 0.0 = infinitely far / static, 1.0 = moves with camera, >1.0 = foreground passing faster)
   - yOffset (parallax vertical offset)
   - repeatX (bool, tile horizontally)
   - optional tint / opacity

2. **Reference speed table**. Default factors:
   - sky 0.05
   - far mountains 0.15
   - mid hills 0.40
   - near props 0.75
   - gameplay layer 1.00
   - foreground grass/railings 1.25

3. **Camera-relative positioning**. Each layer's draw X = `camera.x * scrollFactor` (plus wrap), **NOT** raw world position. Vertical parallax must use `camera.y * scrollFactor` (or a separate verticalFactor) so jumps don't look flat.

4. **Horizontal wrapping**. When `repeatX` is true, tiles must wrap seamlessly using modulo so no gaps appear at any camera position, including negative coordinates.

5. **Asset pipeline**. Document how to split the original single image into depth layers (manual cutout in Photoshop/Krita, or AI segmentation), with naming convention `bg_00_sky.png`, `bg_01_mountains.png`, … Each layer must be exported with transparency preserved (PNG/WebP) and identical width for seamless tiling.

6. **Deterministic update**. Update order per frame: input → camera → layer offsets → draw. No per-frame allocations in the draw loop (cache tile rects).

7. **Performance**. Use batched/sprite-batched draws; only draw tiles that intersect the camera frustum (cull by `[camera.x - screenW, camera.x + screenW]`).

8. **Debuggability**. A toggle to render layer boundaries, current scroll factors, and a "freeze camera" key so a reviewer can visually confirm differential motion in <5 seconds.

## Deliverables

- (a) a `ParallaxLayer` data class
- (b) a `ParallaxBackground` manager with `update(camera)` and `draw(renderer)`
- (c) sample config for a 1920×1080 game with a 5-layer street scene (sky, buildings, shops, poles, road)
- (d) a checklist for asset prep
- (e) a short "why this fixes the treadmill problem" note

## Acceptance Test

With camera moving at 300 px/s:
- sky layer must visually move at ~15 px/s
- gameplay layer at 300 px/s
- foreground at ~375 px/s

A screenshot diff at two camera positions must show **non-uniform pixel displacement** across layers.
