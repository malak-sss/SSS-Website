import fs from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();

function readArg(name, fallback) {
  const index = process.argv.indexOf(name);
  return index >= 0 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const inputArg = readArg("--input", path.join("imgs", "bab-al-bahrain", "bab-clean-potrace-thin.svg"));
const outputArg = readArg("--output", path.join("src", "data", "parsedBuildingPoints.json"));
const INPUT = path.isAbsolute(inputArg) ? inputArg : path.join(ROOT, inputArg);
const OUTPUT = path.isAbsolute(outputArg) ? outputArg : path.join(ROOT, outputArg);

const TARGET_WIDTH = 4.6;
const TARGET_HEIGHT = 3.85;
const MIN_GROUP_POINTS = 4;

const svg = await fs.readFile(INPUT, "utf8");
const pathData = [...svg.matchAll(/<path\b[^>]*\sd="([^"]+)"/g)].map((match) => match[1]);
const viewBoxMatch = svg.match(/viewBox="([^"]+)"/i);
const transformMatch = svg.match(/<g\b[^>]*transform="translate\(([-\d.]+)[,\s]+([-\d.]+)\)\s+scale\(([-\d.]+)[,\s]+([-\d.]+)\)"/i);
const viewBoxParts = viewBoxMatch ? viewBoxMatch[1].trim().split(/\s+/).map(Number) : [0, 0, 1680, 1086];
const transform = transformMatch
  ? {
      translateX: Number(transformMatch[1]),
      translateY: Number(transformMatch[2]),
      scaleX: Number(transformMatch[3]),
      scaleY: Number(transformMatch[4]),
    }
  : {
      translateX: 0,
      translateY: viewBoxParts[3],
      scaleX: 1 / 12,
      scaleY: -1 / 12,
    };

if (!pathData.length) {
  throw new Error(`No path data found in ${INPUT}`);
}

function tokenizePath(d) {
  return d.match(/[a-zA-Z]|[-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?/gi) ?? [];
}

function cubicAt(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  return [
    mt ** 3 * p0[0] + 3 * mt ** 2 * t * p1[0] + 3 * mt * t ** 2 * p2[0] + t ** 3 * p3[0],
    mt ** 3 * p0[1] + 3 * mt ** 2 * t * p1[1] + 3 * mt * t ** 2 * p2[1] + t ** 3 * p3[1],
  ];
}

function quadraticAt(p0, p1, p2, t) {
  const mt = 1 - t;
  return [
    mt ** 2 * p0[0] + 2 * mt * t * p1[0] + t ** 2 * p2[0],
    mt ** 2 * p0[1] + 2 * mt * t * p1[1] + t ** 2 * p2[1],
  ];
}

function distanceToSegment(point, start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  if (dx === 0 && dy === 0) {
    return Math.hypot(point[0] - start[0], point[1] - start[1]);
  }
  const t = Math.max(0, Math.min(1, ((point[0] - start[0]) * dx + (point[1] - start[1]) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(point[0] - (start[0] + t * dx), point[1] - (start[1] + t * dy));
}

function simplifyDouglasPeucker(points, epsilon) {
  if (points.length <= 2) return points;

  let maxDistance = 0;
  let splitIndex = 0;
  const start = points[0];
  const end = points[points.length - 1];

  for (let i = 1; i < points.length - 1; i += 1) {
    const distance = distanceToSegment(points[i], start, end);
    if (distance > maxDistance) {
      maxDistance = distance;
      splitIndex = i;
    }
  }

  if (maxDistance <= epsilon) {
    return [start, end];
  }

  const left = simplifyDouglasPeucker(points.slice(0, splitIndex + 1), epsilon);
  const right = simplifyDouglasPeucker(points.slice(splitIndex), epsilon);
  return [...left.slice(0, -1), ...right];
}

function parsePath(d) {
  const tokens = tokenizePath(d);
  const subpaths = [];
  let index = 0;
  let command = "";
  let current = [0, 0];
  let subpathStart = [0, 0];
  let active = [];

  const isCommand = (token) => /^[a-zA-Z]$/.test(token);
  const read = () => Number(tokens[index++]);
  const hasNumber = () => index < tokens.length && !isCommand(tokens[index]);
  const addPoint = (point) => {
    current = point;
    active.push(point);
  };
  const closeActive = () => {
    if (active.length >= MIN_GROUP_POINTS) {
      subpaths.push(active);
    }
    active = [];
  };

  while (index < tokens.length) {
    if (isCommand(tokens[index])) {
      command = tokens[index++];
    }

    const relative = command === command.toLowerCase();
    const type = command.toUpperCase();

    if (type === "M") {
      closeActive();
      const x = read();
      const y = read();
      current = relative ? [current[0] + x, current[1] + y] : [x, y];
      subpathStart = current;
      active = [current];
      command = relative ? "l" : "L";
      continue;
    }

    if (type === "L") {
      while (hasNumber()) {
        const x = read();
        const y = read();
        addPoint(relative ? [current[0] + x, current[1] + y] : [x, y]);
      }
      continue;
    }

    if (type === "H") {
      while (hasNumber()) {
        const x = read();
        addPoint([relative ? current[0] + x : x, current[1]]);
      }
      continue;
    }

    if (type === "V") {
      while (hasNumber()) {
        const y = read();
        addPoint([current[0], relative ? current[1] + y : y]);
      }
      continue;
    }

    if (type === "C") {
      while (hasNumber()) {
        const c1 = [read(), read()];
        const c2 = [read(), read()];
        const end = [read(), read()];
        const p1 = relative ? [current[0] + c1[0], current[1] + c1[1]] : c1;
        const p2 = relative ? [current[0] + c2[0], current[1] + c2[1]] : c2;
        const p3 = relative ? [current[0] + end[0], current[1] + end[1]] : end;
        [0.33, 0.66, 1].forEach((t) => active.push(cubicAt(current, p1, p2, p3, t)));
        current = p3;
      }
      continue;
    }

    if (type === "Q") {
      while (hasNumber()) {
        const c = [read(), read()];
        const end = [read(), read()];
        const p1 = relative ? [current[0] + c[0], current[1] + c[1]] : c;
        const p2 = relative ? [current[0] + end[0], current[1] + end[1]] : end;
        [0.5, 1].forEach((t) => active.push(quadraticAt(current, p1, p2, t)));
        current = p2;
      }
      continue;
    }

    if (type === "Z") {
      active.push(subpathStart);
      closeActive();
      current = subpathStart;
      continue;
    }

    throw new Error(`Unsupported SVG path command: ${command}`);
  }

  closeActive();
  return subpaths;
}

const rawSubpaths = pathData.flatMap((d) => parsePath(d));

const transformed = rawSubpaths.map((points) =>
  points.map(([x, y]) => {
    const svgX = transform.translateX + x * transform.scaleX;
    const svgY = transform.translateY + y * transform.scaleY;
    return [svgX, svgY];
  }),
);

const allPoints = transformed.flat();
const minX = Math.min(...allPoints.map(([x]) => x));
const maxX = Math.max(...allPoints.map(([x]) => x));
const minY = Math.min(...allPoints.map(([, y]) => y));
const maxY = Math.max(...allPoints.map(([, y]) => y));
const centerX = (minX + maxX) / 2;
const centerY = (minY + maxY) / 2;
const scale = Math.min(TARGET_WIDTH / (maxX - minX), TARGET_HEIGHT / (maxY - minY));

function normalize(points) {
  return points.map(([x, y]) => [
    Number(((x - centerX) * scale).toFixed(4)),
    Number((-(y - centerY) * scale).toFixed(4)),
  ]);
}

function bounds(points) {
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  return {
    minX: Math.min(...xs),
    maxX: Math.max(...xs),
    minY: Math.min(...ys),
    maxY: Math.max(...ys),
  };
}

function classify(points) {
  const b = bounds(points);
  const width = b.maxX - b.minX;
  const height = b.maxY - b.minY;
  const cx = (b.minX + b.maxX) / 2;
  const cy = (b.minY + b.maxY) / 2;

  if (cy > 1.15 && width < 0.28 && height < 0.45) return "merlon";
  if (cy > 0.78 && width > 1.2) return "cornice";
  if (Math.abs(cx) < 0.45 && cy > -0.18 && cy < 0.55 && width < 0.9 && height < 0.95) return "crest";
  if (cy < -0.3 && Math.abs(cx) < 0.95 && width > 0.45 && height > 0.35) return "arch";
  if (width < 0.38 && height < 0.75 && cy < 0.45) return "window";
  if (width > 2.8 || height > 2.2) return "main-facade";
  if (height > 0.95 && width < 0.35) return "column";
  return "detail";
}

const groups = [];
const typeCounts = new Map();

transformed.forEach((points) => {
  const normalized = simplifyDouglasPeucker(normalize(points), 0.008);
  if (normalized.length < MIN_GROUP_POINTS) return;

  const type = classify(normalized);
  const count = (typeCounts.get(type) ?? 0) + 1;
  typeCounts.set(type, count);
  groups.push({
    id: `${type}-${String(count).padStart(3, "0")}`,
    type,
    points: normalized,
  });
});

await fs.mkdir(path.dirname(OUTPUT), { recursive: true });
await fs.writeFile(
  OUTPUT,
  `${JSON.stringify(
    {
      source: path.relative(ROOT, INPUT).replace(/\\/g, "/"),
      generatedBy: "src/tools/parse-bab-svg-points.mjs",
      targetScale: { width: TARGET_WIDTH, height: TARGET_HEIGHT },
      viewBox: viewBoxParts,
      transform,
      bounds: { minX, maxX, minY, maxY },
      groups,
    },
    null,
    2,
  )}\n`,
);

console.log(`Parsed ${groups.length} groups into ${path.relative(ROOT, OUTPUT)}`);
