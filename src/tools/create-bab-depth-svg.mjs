import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "imgs", "bab-al-bahrain");
const SOURCE = path.join(OUT_DIR, "bab-clean-potrace-thin.svg");
const SVG_OUT = path.join(OUT_DIR, "bab-clean-potrace-thin-depth.svg");
const PREVIEW_OUT = path.join(OUT_DIR, "bab-clean-potrace-thin-depth-preview.png");
const HTML_OUT = path.join(OUT_DIR, "preview-bab-clean-potrace-thin-depth.html");

const sourceSvg = await fs.readFile(SOURCE, "utf8");
const frontGroupMatch = sourceSvg.match(/(<g opacity="0\.84"[\s\S]*<\/g>)\s*<\/svg>\s*$/);

if (!frontGroupMatch) {
  throw new Error("Could not find the main Potrace group in the source SVG.");
}

const frontGroup = frontGroupMatch[1]
  .replace(/filter="url\(#line-glow\)"\s*/g, "")
  .replace(/fill="#dff7ff"/g, 'fill="currentColor"');

const viewBox = "-20 -95 1560 1220";
const depth = { x: 72, y: -48 };

const rearEdges = [
  // Ground and outer base.
  [[45, 973], [1385, 973]],

  // Strong roof/cornice tiers.
  [[325, 220], [1040, 138]],
  [[315, 255], [1165, 158]],
  [[210, 352], [1320, 300]],
  [[315, 320], [1025, 245]],
  [[435, 356], [950, 310]],
  [[1010, 326], [1315, 370]],

  // Outer vertical masses.
  [[205, 405], [205, 943]],
  [[370, 330], [370, 943]],
  [[430, 355], [430, 943]],
  [[1008, 170], [1008, 943]],
  [[1040, 310], [1040, 943]],
  [[1215, 305], [1215, 943]],
  [[1315, 370], [1315, 943]],

  // Central gate and arch tunnel.
  [[460, 515], [920, 515]],
  [[492, 830], [492, 943]],
  [[884, 830], [884, 943]],
  [[510, 725], [910, 725]],
  [[635, 835], [885, 720]],

  // Side arches and window planes.
  [[250, 720], [350, 720]],
  [[250, 830], [350, 830]],
  [[1070, 745], [1180, 745]],
  [[1070, 835], [1180, 835]],
  [[260, 510], [335, 710]],
  [[1090, 455], [1185, 690]],
  [[1245, 465], [1295, 695]],

  // Upper colonnade face.
  [[465, 355], [925, 325]],
  [[465, 510], [925, 510]],
  [[500, 375], [500, 505]],
  [[595, 365], [595, 500]],
  [[690, 355], [690, 495]],
  [[785, 345], [785, 490]],
  [[880, 335], [880, 485]],
];

const depthAnchorPoints = [
  // Overall building envelope.
  [45, 973],
  [1385, 973],
  [205, 405],
  [1315, 370],

  // Main stepped roof and cornice corners.
  [325, 220],
  [1040, 138],
  [315, 255],
  [1165, 158],
  [210, 352],
  [1320, 300],
  [1010, 326],
  [1315, 370],

  // Central gate and colonnade blocks.
  [370, 330],
  [1008, 170],
  [430, 943],
  [1040, 943],
  [460, 515],
  [920, 515],
  [492, 830],
  [884, 830],

  // Side tower faces.
  [250, 720],
  [350, 720],
  [1070, 745],
  [1180, 745],
  [1245, 465],
  [1295, 695],
];

function rearEdge([a, b]) {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const x3 = x1 + depth.x;
  const y3 = y1 + depth.y;
  const x4 = x2 + depth.x;
  const y4 = y2 + depth.y;

  return `<path d="M ${x3.toFixed(1)} ${y3.toFixed(1)} L ${x4.toFixed(1)} ${y4.toFixed(1)}" />`;
}

function connector(point, opacity = 0.3) {
  const [x1, y1] = point;
  const x2 = x1 + depth.x;
  const y2 = y1 + depth.y;

  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}" opacity="${opacity}" />`;
}

const rearEdgeMarkup = rearEdges.map((segment) => rearEdge(segment)).join("\n");
const depthConnectorMarkup = depthAnchorPoints.map((point) => connector(point)).join("\n");

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="none" preserveAspectRatio="xMidYMid meet">
  <title>Bab Al Bahrain CAD depth wireframe</title>
  <desc>Depth-enhanced architectural wireframe generated from bab-clean-potrace-thin.svg.</desc>
  <defs>
    <filter id="depth-glow" x="-6%" y="-6%" width="112%" height="112%">
      <feGaussianBlur stdDeviation="0.18" result="softGlow" />
      <feMerge>
        <feMergeNode in="softGlow" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>

  <rect x="-20" y="-95" width="1560" height="1220" fill="transparent" />

  <g color="#5faec4" opacity="0.34" transform="translate(${depth.x * 1.45} ${depth.y * 1.45})" filter="url(#depth-glow)">
    ${frontGroup}
  </g>
  <g color="#8bd9ef" opacity="0.5" transform="translate(${depth.x} ${depth.y})" filter="url(#depth-glow)">
    ${frontGroup}
  </g>

  <g stroke="#8bd9ef" stroke-width="1.05" stroke-linecap="round" stroke-linejoin="round" opacity="0.46" filter="url(#depth-glow)">
    ${rearEdgeMarkup}
    ${depthConnectorMarkup}
  </g>

  <g color="#e5fbff" opacity="0.93" filter="url(#depth-glow)">
    ${frontGroup}
  </g>
</svg>
`;

await fs.writeFile(SVG_OUT, svg);

const rendered = await sharp(SVG_OUT).png().toBuffer();
await sharp({
  create: {
    width: 1560,
    height: 1220,
    channels: 4,
    background: "#020812",
  },
})
  .composite([{ input: rendered, left: 0, top: 0 }])
  .png({ compressionLevel: 9, adaptiveFiltering: true })
  .toFile(PREVIEW_OUT);

await fs.writeFile(
  HTML_OUT,
  `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Bab Al Bahrain CAD Depth Preview</title>
    <style>
      html, body { margin: 0; min-height: 100%; background: #020812; }
      body { display: grid; place-items: center; padding: 28px; box-sizing: border-box; }
      img { display: block; width: min(100%, 1560px); height: auto; }
    </style>
  </head>
  <body>
    <img src="./bab-clean-potrace-thin-depth.svg" alt="Bab Al Bahrain CAD depth wireframe" />
  </body>
</html>
`,
);

console.log(`Created ${path.relative(ROOT, SVG_OUT)}`);
console.log(`Created ${path.relative(ROOT, PREVIEW_OUT)}`);
console.log(`Created ${path.relative(ROOT, HTML_OUT)}`);
