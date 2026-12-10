/**
 * Creates a transparent-background version of the Rovie Estates logo.
 *
 * The supplied logo PNG sits on a dark rounded plate (#1a1a1a). Over video and
 * glass surfaces that plate reads as a black box, so this script removes only
 * the plate area that is connected to the image border (flood fill). Everything
 * enclosed by the artwork — the black strokes of the "R", the gap inside the
 * gold ring — is untouched, so the mark itself keeps its original appearance.
 * Anti-aliased edge pixels are un-mixed from the plate colour (colour-to-alpha)
 * so the gold edges stay smooth on any background.
 *
 * Usage: node scripts/process-logo.mjs
 */
import sharp from 'sharp';

const jobs = [
  { input: 'src/assets/brand/logo-main.png', output: 'src/assets/brand/logo-main-transparent.png' },
];

const PLATE = [26, 26, 26];
const TOLERANCE = 22;

function colourToAlpha(r, g, b, bg) {
  // GIMP-style colour-to-alpha: smallest alpha that keeps the foreground in gamut.
  let alpha = 0;
  const c = [r, g, b];
  for (let i = 0; i < 3; i++) {
    const d = c[i] - bg[i];
    const a = d > 0 ? d / (255 - bg[i]) : d < 0 ? -d / bg[i] : 0;
    alpha = Math.max(alpha, a);
  }
  if (alpha <= 0) return [0, 0, 0, 0];
  const fg = c.map((v, i) => Math.round(bg[i] + (v - bg[i]) / alpha));
  return [...fg, Math.round(alpha * 255)];
}

for (const { input, output } of jobs) {
  const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = info;
  const idx = (x, y) => (y * w + x) * 4;
  const isPlate = (x, y) => {
    const i = idx(x, y);
    if (data[i + 3] < 24) return true;
    const d = Math.hypot(data[i] - PLATE[0], data[i + 1] - PLATE[1], data[i + 2] - PLATE[2]);
    return d <= TOLERANCE;
  };

  const removed = new Uint8Array(w * h);
  const queue = [];
  for (let x = 0; x < w; x++) queue.push([x, 0], [x, h - 1]);
  for (let y = 0; y < h; y++) queue.push([0, y], [w - 1, y]);
  while (queue.length) {
    const [x, y] = queue.pop();
    if (x < 0 || y < 0 || x >= w || y >= h) continue;
    const k = y * w + x;
    if (removed[k] || !isPlate(x, y)) continue;
    removed[k] = 1;
    queue.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }

  const out = Buffer.from(data);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const k = y * w + x;
      const i = k * 4;
      if (removed[k]) {
        out[i + 3] = 0;
        continue;
      }
      // Edge pixel next to removed plate: un-mix the plate colour.
      const touchesPlate =
        (x > 0 && removed[k - 1]) || (x < w - 1 && removed[k + 1]) ||
        (y > 0 && removed[k - w]) || (y < h - 1 && removed[k + w]);
      if (touchesPlate && data[i + 3] > 0) {
        const [r, g, b, a] = colourToAlpha(data[i], data[i + 1], data[i + 2], PLATE);
        out[i] = r; out[i + 1] = g; out[i + 2] = b;
        out[i + 3] = Math.round((a / 255) * data[i + 3]);
      }
    }
  }

  await sharp(out, { raw: { width: w, height: h, channels: 4 } })
    .trim({ threshold: 1 })
    .png({ compressionLevel: 9 })
    .toFile(output);
  const meta = await sharp(output).metadata();
  console.log(`${output}  ${meta.width}x${meta.height}`);
}
