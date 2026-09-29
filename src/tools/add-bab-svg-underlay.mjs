import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import sharp from "sharp";

const execFileAsync = promisify(execFile);

const ROOT = process.cwd();
const ASSET_DIR = path.join(ROOT, "imgs", "bab-al-bahrain");
const POTRACE = path.join(ROOT, "tools", "potrace-1.16.win64", "potrace.exe");
const UNDERLAY_ID = "bab-facade-underlay";
const UNDERLAY_OPACITY = "0.62";

const TARGETS = [
  {
    source: "ref-front.png",
    svg: "bab-front-potrace-thin.svg",
    mask: "bab-front-underlay-mask.pbm",
    trace: "bab-front-underlay-trace.svg",
  },
  {
    source: "ref-back.png",
    svg: "bab-back-potrace-thin.svg",
    mask: "bab-back-underlay-mask.pbm",
    trace: "bab-back-underlay-trace.svg",
  },
];

const WHITE_THRESHOLD = 92;
const DILATE_RADIUS = 6;

function luma(raw, index) {
  return 0.299 * raw[index] + 0.587 * raw[index + 1] + 0.114 * raw[index + 2];
}

function dilate(mask, width, height, radius) {
  const result = new Uint8Array(mask.length);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      let hit = false;

      for (let dy = -radius; dy <= radius && !hit; dy += 1) {
        for (let dx = -radius; dx <= radius; dx += 1) {
          if (dx * dx + dy * dy > radius * radius) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          if (mask[ny * width + nx]) {
            hit = true;
            break;
          }
        }
      }

      result[y * width + x] = hit ? 1 : 0;
    }
  }

  return result;
}

function floodOutside(barrier, width, height) {
  const outside = new Uint8Array(width * height);
  const queue = [];
  let cursor = 0;

  const enqueue = (x, y) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const index = y * width + x;
    if (outside[index] || barrier[index]) return;
    outside[index] = 1;
    queue.push([x, y]);
  };

  for (let x = 0; x < width; x += 1) {
    enqueue(x, 0);
    enqueue(x, height - 1);
  }

  for (let y = 0; y < height; y += 1) {
    enqueue(0, y);
    enqueue(width - 1, y);
  }

  while (cursor < queue.length) {
    const [x, y] = queue[cursor];
    cursor += 1;
    enqueue(x + 1, y);
    enqueue(x - 1, y);
    enqueue(x, y + 1);
    enqueue(x, y - 1);
  }

  return outside;
}

async function writePbm(filePath, mask, width, height) {
  const rows = ["P1", `${width} ${height}`];

  for (let y = 0; y < height; y += 1) {
    const row = [];
    for (let x = 0; x < width; x += 1) {
      row.push(mask[y * width + x] ? "1" : "0");
    }
    rows.push(row.join(" "));
  }

  await fs.writeFile(filePath, `${rows.join("\n")}\n`);
}

function extractUnderlayGroup(svg) {
  const groupMatch = svg.match(/<g\b[^>]*transform="translate\([^"]+\)\s+scale\([^"]+\)"[^>]*>[\s\S]*?<\/g>\s*<\/g>\s*<\/svg>/i);
  if (!groupMatch) {
    throw new Error("Could not extract underlay group from Potrace output.");
  }

  return groupMatch[0]
    .replace(/\s*<\/svg>\s*$/i, "")
    .replace(/<g\b/i, `<g id="${UNDERLAY_ID}" opacity="${UNDERLAY_OPACITY}"`)
    .replace(/fill="[^"]*"/i, 'fill="#0b1220"')
    .replace(/stroke="[^"]*"/i, 'stroke="none"');
}

function insertUnderlay(svg, underlayGroup) {
  const withoutOldPath = svg.replace(new RegExp(`<path id="${UNDERLAY_ID}"[^>]*>\\s*`, "g"), "");
  const withoutOldGroup = withoutOldPath.replace(
    new RegExp(`<g id="${UNDERLAY_ID}"[\\s\\S]*?<\\/g>\\s*`, "g"),
    "",
  );

  return withoutOldGroup.replace(/(<metadata>[\s\S]*?<\/metadata>\s*)/, `$1${underlayGroup}\n`);
}

for (const target of TARGETS) {
  const sourcePath = path.join(ASSET_DIR, target.source);
  const maskPath = path.join(ASSET_DIR, target.mask);
  const tracePath = path.join(ASSET_DIR, target.trace);
  const svgPath = path.join(ASSET_DIR, target.svg);
  const metadata = await sharp(sourcePath).metadata();
  const { width, height } = metadata;
  const raw = await sharp(sourcePath).removeAlpha().raw().toBuffer();
  const whiteLines = new Uint8Array(width * height);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const index = y * width + x;
      const rawIndex = index * 3;
      whiteLines[index] = luma(raw, rawIndex) > WHITE_THRESHOLD ? 1 : 0;
    }
  }

  const barrier = dilate(whiteLines, width, height, DILATE_RADIUS);
  const outside = floodOutside(barrier, width, height);
  const underlayMask = new Uint8Array(width * height);

  for (let i = 0; i < underlayMask.length; i += 1) {
    underlayMask[i] = outside[i] ? 0 : 1;
  }

  await writePbm(maskPath, underlayMask, width, height);
  await execFileAsync(POTRACE, [
    "-s",
    "--group",
    "-C",
    "#0b1220",
    "-t",
    "120",
    "-a",
    "0.75",
    "-O",
    "0.22",
    "-u",
    "12",
    "-o",
    tracePath,
    maskPath,
  ]);

  const underlayTrace = await fs.readFile(tracePath, "utf8");
  const underlayGroup = extractUnderlayGroup(underlayTrace);
  const svg = await fs.readFile(svgPath, "utf8");
  await fs.writeFile(svgPath, insertUnderlay(svg, underlayGroup));
  console.log(`Updated ${path.relative(ROOT, svgPath)}`);
}
