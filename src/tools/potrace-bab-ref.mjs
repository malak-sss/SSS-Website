import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "imgs", "bab-al-bahrain", "ref.png");
const OUT_DIR = path.join(ROOT, "imgs", "bab-al-bahrain");
const POTRACE = path.join(ROOT, "tools", "potrace-1.16.win64", "potrace.exe");

const TRACE_VARIANTS = {
  default: {
    suffix: "",
    minRgbThreshold: 58,
    lumaThreshold: 82,
    localEdgeThreshold: 24,
    turdsize: "7",
    alphamax: "0.55",
    opttolerance: "0.12",
    glow: "0.45",
    opacity: "1",
    thinningPasses: 0,
  },
  thin: {
    suffix: "-thin",
    minRgbThreshold: 72,
    lumaThreshold: 102,
    localEdgeThreshold: 34,
    turdsize: "10",
    alphamax: "0.45",
    opttolerance: "0.08",
    glow: "0.08",
    opacity: "0.82",
    thinningPasses: 0,
  },
};

const variantName = process.argv.includes("--thin") ? "thin" : "default";
const variant = TRACE_VARIANTS[variantName];

const PBM_OUT = path.join(OUT_DIR, `bab-al-bahrain-ref-potrace${variant.suffix}-source.pbm`);
const SVG_OUT = path.join(OUT_DIR, `bab-al-bahrain-ref-potrace${variant.suffix}.svg`);
const DARK_PREVIEW = path.join(OUT_DIR, `bab-al-bahrain-ref-potrace${variant.suffix}-dark-preview.png`);
const HTML_PREVIEW = path.join(OUT_DIR, `preview-bab-potrace${variant.suffix}.html`);

// Tuning:
// Lower threshold = more faint drafting lines and texture.
// Higher threshold = cleaner but less detailed trace.
const MIN_RGB_THRESHOLD = variant.minRgbThreshold;
const LUMA_THRESHOLD = variant.lumaThreshold;
const LOCAL_EDGE_THRESHOLD = variant.localEdgeThreshold;

// Keep enough tiny drafting detail, but remove isolated dust.
const POTRACE_TURDSIZE = variant.turdsize;
const POTRACE_ALPHAMAX = variant.alphamax;
const POTRACE_OPTTOLERANCE = variant.opttolerance;

// Mask labels/text while preserving the architectural drawing as much as possible.
// Coordinates are based on ref.png at 1448 x 1086.
const TEXT_MASKS = [
  { x: 0, y: 190, w: 170, h: 710 },
  { x: 1265, y: 295, w: 183, h: 470 },
  { x: 300, y: 925, w: 860, h: 161 },
];

const isMasked = (x, y) =>
  TEXT_MASKS.some(
    (mask) =>
      x >= mask.x &&
      x < mask.x + mask.w &&
      y >= mask.y &&
      y < mask.y + mask.h,
  );

const metadata = await sharp(SOURCE).metadata();
const { width, height } = metadata;
const raw = await sharp(SOURCE).removeAlpha().raw().toBuffer();

const lumaAt = (x, y) => {
  const safeX = Math.max(0, Math.min(width - 1, x));
  const safeY = Math.max(0, Math.min(height - 1, y));
  const i = (safeY * width + safeX) * 3;
  return 0.299 * raw[i] + 0.587 * raw[i + 1] + 0.114 * raw[i + 2];
};

let mask = new Uint8Array(width * height);

for (let y = 0; y < height; y += 1) {
  for (let x = 0; x < width; x += 1) {
    const i = (y * width + x) * 3;
    const r = raw[i];
    const g = raw[i + 1];
    const b = raw[i + 2];
    const minRgb = Math.min(r, g, b);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    const localEdge =
      Math.abs(luma - lumaAt(x - 1, y)) +
      Math.abs(luma - lumaAt(x + 1, y)) +
      Math.abs(luma - lumaAt(x, y - 1)) +
      Math.abs(luma - lumaAt(x, y + 1));

    const isLine =
      !isMasked(x, y) &&
      (minRgb >= MIN_RGB_THRESHOLD ||
        luma >= LUMA_THRESHOLD ||
        (minRgb >= 38 && localEdge >= LOCAL_EDGE_THRESHOLD));

    mask[y * width + x] = isLine ? 1 : 0;
  }
}

const getMask = (data, x, y) => {
  if (x < 0 || x >= width || y < 0 || y >= height) {
    return 0;
  }

  return data[y * width + x];
};

// Thin only the bodies of heavier strokes. Sparse one-pixel construction marks are preserved.
for (let pass = 0; pass < variant.thinningPasses; pass += 1) {
  const thinned = new Uint8Array(mask);

  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const i = y * width + x;

      if (!mask[i]) {
        continue;
      }

      const n = getMask(mask, x, y - 1);
      const s = getMask(mask, x, y + 1);
      const e = getMask(mask, x + 1, y);
      const w = getMask(mask, x - 1, y);
      const ne = getMask(mask, x + 1, y - 1);
      const nw = getMask(mask, x - 1, y - 1);
      const se = getMask(mask, x + 1, y + 1);
      const sw = getMask(mask, x - 1, y + 1);
      const neighborCount = n + s + e + w + ne + nw + se + sw;
      const isBoundary = n === 0 || s === 0 || e === 0 || w === 0;

      if (isBoundary && neighborCount > 2) {
        thinned[i] = 0;
      }
    }
  }

  mask = thinned;
}

const rows = [];
rows.push("P1");
rows.push(`${width} ${height}`);

for (let y = 0; y < height; y += 1) {
  const bits = [];

  for (let x = 0; x < width; x += 1) {
    bits.push(mask[y * width + x] ? "1" : "0");
  }

  rows.push(bits.join(" "));
}

await fs.writeFile(PBM_OUT, `${rows.join("\n")}\n`);

await execFileAsync(POTRACE, [
  "-s",
  "--group",
  "-C",
  "#dff7ff",
  "-t",
  POTRACE_TURDSIZE,
  "-a",
  POTRACE_ALPHAMAX,
  "-O",
  POTRACE_OPTTOLERANCE,
  "-u",
  "12",
  "-o",
  SVG_OUT,
  PBM_OUT,
]);

let svg = await fs.readFile(SVG_OUT, "utf8");
const filterMarkup = `<defs><filter id="line-glow" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="${variant.glow}" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;

svg = svg
  .replace(/<\?xml[^>]*>\s*/i, "")
  .replace(/<!DOCTYPE[^>]*>\s*/i, "")
  .replace(
    /<svg([^>]*)>/i,
    `<svg$1>\n<title>Bab Al Bahrain traced architectural linework${variantName === "thin" ? " - thin line variant" : ""}</title>\n<desc>Potrace vector trace generated from imgs/bab-al-bahrain/ref.png with text labels masked out.</desc>\n${filterMarkup}`,
  )
  .replace(/<g /, `<g opacity="${variant.opacity}" filter="url(#line-glow)" `);
await fs.writeFile(SVG_OUT, svg);

const renderedSvg = await sharp(SVG_OUT).png().toBuffer();
await sharp({
  create: {
    width,
    height,
    channels: 4,
    background: "#061120",
  },
})
  .composite([{ input: renderedSvg }])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(DARK_PREVIEW);

await fs.writeFile(
  HTML_PREVIEW,
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bab Al Bahrain Potrace${variantName === "thin" ? " Thin" : ""} Preview</title>
    <style>
      html, body { margin: 0; min-height: 100%; background: radial-gradient(circle at 50% 44%, #09203a 0%, #061120 48%, #020812 100%); }
      body { display: grid; place-items: center; padding: 28px; box-sizing: border-box; }
      img { display: block; width: min(100%, ${width}px); height: auto; }
    </style>
  </head>
  <body>
    <img src="./bab-al-bahrain-ref-potrace${variant.suffix}.svg" alt="Bab Al Bahrain traced architectural linework" />
  </body>
</html>
`,
);

console.log(`Created ${path.relative(ROOT, PBM_OUT)}`);
console.log(`Created ${path.relative(ROOT, SVG_OUT)}`);
console.log(`Created ${path.relative(ROOT, DARK_PREVIEW)}`);
console.log(`Created ${path.relative(ROOT, HTML_PREVIEW)}`);
