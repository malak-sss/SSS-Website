import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "imgs", "bab-al-bahrain", "image.png");
const OUT_DIR = path.join(ROOT, "imgs", "bab-al-bahrain");

const TRACE_PNG = path.join(OUT_DIR, "bab-al-bahrain-reference-trace.png");
const TRACE_SVG = path.join(OUT_DIR, "bab-al-bahrain-reference-trace.svg");
const DARK_PREVIEW = path.join(OUT_DIR, "bab-al-bahrain-reference-trace-dark-preview.png");

// Tuning: lower threshold keeps more faint drafting lines; higher threshold cleans noise.
const LINE_THRESHOLD = 22;
const LINE_SOFTNESS = 158;
const ALPHA_POWER = 0.72;
const TRACE_OPACITY = 0.98;
const NOISE_FLOOR = 0.055;

// Text/label regions from the reference image. The drawing linework remains; labels are removed.
const TEXT_MASKS = [
  { x: 1215, y: 198, w: 213, h: 88 },
  { x: 1225, y: 405, w: 203, h: 92 },
  { x: 1225, y: 575, w: 203, h: 92 },
  { x: 1215, y: 770, w: 213, h: 102 },
  { x: 46, y: 535, w: 190, h: 100 },
  { x: 44, y: 700, w: 205, h: 100 },
  { x: 285, y: 985, w: 860, h: 117 },
];

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));

const isMaskedText = (x, y) =>
  TEXT_MASKS.some((mask) => (
    x >= mask.x &&
    x <= mask.x + mask.w &&
    y >= mask.y &&
    y <= mask.y + mask.h
  ));

const source = sharp(SOURCE).ensureAlpha();
const metadata = await source.metadata();
const { width, height } = metadata;

const raw = await source.raw().toBuffer();
const output = Buffer.alloc(width * height * 4);

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const index = (y * width + x) * 4;
    const r = raw[index];
    const g = raw[index + 1];
    const b = raw[index + 2];
    const minRgb = Math.min(r, g, b);
    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    const coolLineSignal = clamp((minRgb - LINE_THRESHOLD) / LINE_SOFTNESS);
    const brightLineSignal = clamp((luminance - 34) / 200);
    let alpha = Math.max(coolLineSignal, brightLineSignal * 0.72);

    if (isMaskedText(x, y)) {
      alpha = 0;
    }

    if (alpha < NOISE_FLOOR) {
      alpha = 0;
    }

    alpha = Math.pow(alpha, ALPHA_POWER) * TRACE_OPACITY;

    const brightness = clamp((luminance - 34) / 190);
    output[index] = Math.round(198 + brightness * 57);
    output[index + 1] = Math.round(222 + brightness * 33);
    output[index + 2] = 255;
    output[index + 3] = Math.round(alpha * 255);
  }
}

await sharp(output, { raw: { width, height, channels: 4 } })
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(TRACE_PNG);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" fill="none">
  <title>Bab Al Bahrain reference traced architectural linework</title>
  <desc>Transparent high-fidelity trace extracted from the supplied architectural drawing. Text labels are masked out.</desc>
  <defs>
    <filter id="trace-glow" x="-4%" y="-4%" width="108%" height="108%">
      <feGaussianBlur stdDeviation="0.55" result="softGlow" />
      <feMerge>
        <feMergeNode in="softGlow" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
  <image href="./bab-al-bahrain-reference-trace.png" x="0" y="0" width="${width}" height="${height}" preserveAspectRatio="xMidYMid meet" filter="url(#trace-glow)" />
</svg>
`;

await fs.writeFile(TRACE_SVG, svg);

const traceBuffer = await fs.readFile(TRACE_PNG);
await sharp({
  create: {
    width,
    height,
    channels: 4,
    background: "#061120",
  },
})
  .composite([{ input: traceBuffer }])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(DARK_PREVIEW);

console.log(`Created ${path.relative(ROOT, TRACE_PNG)}`);
console.log(`Created ${path.relative(ROOT, TRACE_SVG)}`);
console.log(`Created ${path.relative(ROOT, DARK_PREVIEW)}`);
