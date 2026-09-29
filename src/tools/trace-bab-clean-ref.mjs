import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "imgs", "bab-al-bahrain");
const POTRACE = path.join(ROOT, "tools", "potrace-1.16.win64", "potrace.exe");

function readArg(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const VARIANTS = {
  default: {
    suffix: "",
    minRgbThreshold: 108,
    lumaThreshold: 132,
    edgeMinRgbThreshold: 70,
    edgeThreshold: 28,
    thinningPasses: 0,
    opacity: "0.9",
    glow: "0.08",
    turdsize: "6",
    alphamax: "0.38",
    opttolerance: "0.08",
  },
  thin: {
    suffix: "-thin",
    minRgbThreshold: 122,
    lumaThreshold: 146,
    edgeMinRgbThreshold: 82,
    edgeThreshold: 31,
    thinningPasses: 0,
    opacity: "0.84",
    glow: "0.02",
    turdsize: "5",
    alphamax: "0.28",
    opttolerance: "0.05",
  },
};

const variantName = process.argv.includes("--thin") ? "thin" : "default";
const variant = VARIANTS[variantName];
const sourceName = readArg("--source", "image.png");
const outputName = readArg("--name", "bab-clean");
const SOURCE = path.isAbsolute(sourceName) ? sourceName : path.join(OUT_DIR, sourceName);

const PBM_OUT = path.join(OUT_DIR, `${outputName}-potrace${variant.suffix}-source.pbm`);
const SVG_OUT = path.join(OUT_DIR, `${outputName}-potrace${variant.suffix}.svg`);
const DARK_PREVIEW = path.join(OUT_DIR, `${outputName}-potrace${variant.suffix}-preview.png`);
const HTML_PREVIEW = path.join(OUT_DIR, `preview-${outputName}-potrace${variant.suffix}.html`);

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
    const edge =
      Math.abs(luma - lumaAt(x - 1, y)) +
      Math.abs(luma - lumaAt(x + 1, y)) +
      Math.abs(luma - lumaAt(x, y - 1)) +
      Math.abs(luma - lumaAt(x, y + 1));

    mask[y * width + x] =
      minRgb > variant.minRgbThreshold ||
      luma > variant.lumaThreshold ||
      (minRgb > variant.edgeMinRgbThreshold && edge > variant.edgeThreshold)
        ? 1
        : 0;
  }
}

const getMask = (data, x, y) => {
  if (x < 0 || x >= width || y < 0 || y >= height) {
    return 0;
  }

  return data[y * width + x];
};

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
      const verticalContinuity = n + s >= 1;
      const horizontalContinuity = e + w >= 1;
      const diagonalContinuity = ne + nw + se + sw >= 1;
      const isHeavyInterior = neighborCount >= 5 && verticalContinuity && horizontalContinuity && diagonalContinuity;

      if (isHeavyInterior && (n === 0 || s === 0 || e === 0 || w === 0)) {
        thinned[i] = 0;
      }
    }
  }

  mask = thinned;
}

const rows = ["P1", `${width} ${height}`];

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
  variant.turdsize,
  "-a",
  variant.alphamax,
  "-O",
  variant.opttolerance,
  "-u",
  "12",
  "-o",
  SVG_OUT,
  PBM_OUT,
]);

let svg = await fs.readFile(SVG_OUT, "utf8");
const filterMarkup =
  `<defs><filter id="line-glow" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="${variant.glow}" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;

svg = svg
  .replace(/<\?xml[^>]*>\s*/i, "")
  .replace(/<!DOCTYPE[^>]*>\s*/i, "")
  .replace(
    /<svg([^>]*)>/i,
    `<svg$1>\n<title>Bab Al Bahrain ${outputName} Potrace${variantName === "thin" ? " thin CAD variant" : ""}</title>\n<desc>Potrace vector trace generated from ${path.relative(ROOT, SOURCE).replace(/\\/g, "/")}.</desc>\n${filterMarkup}`,
  )
  .replace(/<g /, `<g opacity="${variant.opacity}" filter="url(#line-glow)" `);

await fs.writeFile(SVG_OUT, svg);

const renderedSvg = await sharp(SVG_OUT).png().toBuffer();
await sharp({
  create: {
    width,
    height,
    channels: 4,
    background: "#020812",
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
    <title>Bab Al Bahrain ${outputName} Potrace${variantName === "thin" ? " Thin" : ""} Preview</title>
    <style>
      html, body { margin: 0; min-height: 100%; background: #020812; }
      body { display: grid; place-items: center; padding: 28px; box-sizing: border-box; }
      img { display: block; width: min(100%, ${width}px); height: auto; }
    </style>
  </head>
  <body>
    <img src="./${outputName}-potrace${variant.suffix}.svg" alt="Bab Al Bahrain ${outputName} Potrace trace" />
  </body>
</html>
`,
);

console.log(`Created ${path.relative(ROOT, SVG_OUT)}`);
console.log(`Created ${path.relative(ROOT, DARK_PREVIEW)}`);
console.log(`Created ${path.relative(ROOT, HTML_PREVIEW)}`);
