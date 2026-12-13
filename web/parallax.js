/**
 * Engine-agnostic Canvas2D parallax background.
 * Usage:
 *   const bg = new ParallaxBackground(canvas, STREET_LAYERS);
 *   bg.setCamera(player.x, player.y);
 *   bg.draw();
 */

export class ParallaxBackground {
  /**
   * @param {HTMLCanvasElement} canvas
   * @param {Array<{img: HTMLImageElement, scrollFactor: number, verticalFactor?: number, yOffset?: number, repeatX?: boolean, tint?: string}>} layers
   */
  constructor(canvas, layers) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.layers = layers;
    this.camX = 0;
    this.camY = 0;
    this.debug = false;
    this.frozen = false;
    this._frozenX = 0;
    this._frozenY = 0;
  }

  setCamera(x, y) {
    if (!this.frozen) {
      this.camX = x;
      this.camY = y;
    }
  }

  freeze(toggle = true) {
    if (toggle && !this.frozen) {
      this._frozenX = this.camX;
      this._frozenY = this.camY;
    }
    this.frozen = toggle;
    if (this.frozen) {
      this.camX = this._frozenX;
      this.camY = this._frozenY;
    }
  }

  draw() {
    const { ctx, canvas } = this;
    const vw = canvas.width;
    const vh = canvas.height;

    for (const L of this.layers) {
      if (!L.img || !L.img.complete || L.img.naturalWidth === 0) continue;

      const tw = L.img.width;
      const ox = this.camX * L.scrollFactor;
      const oy = -this.camY * (L.verticalFactor ?? L.scrollFactor) + (L.yOffset ?? 0);

      if (L.tint) {
        ctx.save();
        ctx.globalAlpha = 1;
        // Simple tint via multiply (limited but zero-dependency)
      }

      if (L.repeatX !== false) {
        // Start one tile left of the leftmost visible edge
        const first = Math.floor(ox / tw) - 1;
        for (let i = first; ; i++) {
          const tx = i * tw - ox;
          if (tx > vw + tw) break;
          ctx.drawImage(L.img, tx, oy);
        }
      } else {
        ctx.drawImage(L.img, -ox, oy);
      }

      if (L.tint) ctx.restore();
    }

    if (this.debug) {
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.6)';
      ctx.fillRect(8, 8, 280, 20 + this.layers.length * 18);
      ctx.fillStyle = '#ffff00';
      ctx.font = '14px monospace';
      ctx.fillText('Parallax Debug', 14, 24);
      this.layers.forEach((L, i) => {
        const txt = `L${i}  f=${L.scrollFactor.toFixed(2)}  v=${(L.verticalFactor ?? L.scrollFactor).toFixed(2)}  y=${L.yOffset ?? 0}`;
        ctx.fillStyle = '#ffffff';
        ctx.fillText(txt, 14, 44 + i * 18);
      });
      ctx.restore();
    }
  }

  /**
   * Convenience demo update (moves camera at constant speed).
   * @param {number} dt seconds
   * @param {number} camSpeedPxPerSec
   */
  update(dt, camSpeedPxPerSec = 300) {
    this.setCamera(this.camX + camSpeedPxPerSec * dt, this.camY);
    this.draw();
  }
}

// ---------------------------------------------------------------------------
// Sample 1920×1080 street scene configuration
// ---------------------------------------------------------------------------
export const STREET_LAYERS = [
  { img: new Image(), scrollFactor: 0.05, verticalFactor: 0.02, yOffset: 0,   repeatX: true }, // sky
  { img: new Image(), scrollFactor: 0.15, verticalFactor: 0.10, yOffset: 0,   repeatX: true }, // buildings
  { img: new Image(), scrollFactor: 0.40, verticalFactor: 0.30, yOffset: 120, repeatX: true }, // shops
  { img: new Image(), scrollFactor: 0.75, verticalFactor: 0.55, yOffset: 200, repeatX: true }, // poles
  { img: new Image(), scrollFactor: 1.00, verticalFactor: 1.00, yOffset: 480, repeatX: true }, // road
  { img: new Image(), scrollFactor: 1.25, verticalFactor: 1.20, yOffset: 560, repeatX: true }, // foreground
];

const NAMES = ['sky', 'buildings', 'shops', 'poles', 'road', 'foreground'];
STREET_LAYERS.forEach((L, i) => {
  L.img.src = `../assets/bg_0${i}_${NAMES[i]}.png`;
});
