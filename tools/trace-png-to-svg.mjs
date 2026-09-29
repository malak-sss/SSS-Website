import { spawnSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, extname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const rootDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const potraceExe = join(rootDir, "tools", "potrace-1.16.win64", "potrace.exe");

function usage() {
  console.log(`Usage:
  npm run trace:svg -- <input.png> [output.svg] [options]

Options:
  --threshold <0-255>    Pixel cutoff for black lines. Default: 180
  --color <#rrggbb>      SVG foreground color. Default: #000000
  --invert               Trace light lines instead of dark lines
  --tight                Trim whitespace around the traced SVG
  --turdsize <number>    Suppress speckles up to this size. Default: 2
  --alphamax <number>    Corner threshold. Default: 1
  --opttolerance <num>   Curve optimization tolerance. Default: 0.2
`);
}

function readArgs(argv) {
  const positional = [];
  const options = {
    threshold: 180,
    color: "#000000",
    invert: false,
    tight: false,
    turdsize: 2,
    alphamax: 1,
    opttolerance: 0.2,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      options.help = true;
    } else if (arg === "--invert") {
      options.invert = true;
    } else if (arg === "--tight") {
      options.tight = true;
    } else if (arg.startsWith("--")) {
      const key = arg.slice(2);
      const value = argv[i + 1];
      if (!value || value.startsWith("--")) {
        throw new Error(`Missing value for ${arg}`);
      }
      i += 1;

      if (key === "threshold") options.threshold = Number(value);
      else if (key === "color") options.color = value;
      else if (key === "turdsize") options.turdsize = Number(value);
      else if (key === "alphamax") options.alphamax = Number(value);
      else if (key === "opttolerance") options.opttolerance = Number(value);
      else throw new Error(`Unknown option ${arg}`);
    } else {
      positional.push(arg);
    }
  }

  if (!Number.isFinite(options.threshold) || options.threshold < 0 || options.threshold > 255) {
    throw new Error("--threshold must be a number from 0 to 255");
  }

  if (!/^#[0-9a-f]{6}$/i.test(options.color)) {
    throw new Error("--color must look like #000000");
  }

  return { positional, options };
}

function absolutePath(inputPath) {
  return isAbsolute(inputPath) ? inputPath : resolve(rootDir, inputPath);
}

function defaultOutputPath(inputPath) {
  return join(dirname(inputPath), `${inputPath.slice(0, -extname(inputPath).length)}.svg`);
}

async function writePbm(inputPath, outputPath, options) {
  const { data, info } = await sharp(inputPath)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  const rowBytes = Math.ceil(width / 8);
  const bitmap = Buffer.alloc(rowBytes * height);

  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      const pixelIndex = (y * width + x) * channels;
      const alpha = data[pixelIndex + 3] / 255;
      const r = data[pixelIndex] * alpha + 255 * (1 - alpha);
      const g = data[pixelIndex + 1] * alpha + 255 * (1 - alpha);
      const b = data[pixelIndex + 2] * alpha + 255 * (1 - alpha);
      const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const isBlack = options.invert
        ? luminance >= options.threshold
        : luminance <= options.threshold;

      if (isBlack) {
        bitmap[y * rowBytes + Math.floor(x / 8)] |= 0x80 >> (x % 8);
      }
    }
  }

  const header = Buffer.from(`P4\n${width} ${height}\n`, "ascii");
  writeFileSync(outputPath, Buffer.concat([header, bitmap]));
}

async function main() {
  const { positional, options } = readArgs(process.argv.slice(2));

  if (options.help || positional.length < 1) {
    usage();
    process.exit(options.help ? 0 : 1);
  }

  const inputPath = absolutePath(positional[0]);
  const outputPath = positional[1]
    ? absolutePath(positional[1])
    : defaultOutputPath(inputPath);

  mkdirSync(dirname(outputPath), { recursive: true });

  const tempPath = join(rootDir, "tools", `.trace-${Date.now()}.pbm`);
  await writePbm(inputPath, tempPath, options);

  const potraceArgs = [
    "-s",
    "--flat",
    "--color",
    options.color,
    "--turdsize",
    String(options.turdsize),
    "--alphamax",
    String(options.alphamax),
    "--opttolerance",
    String(options.opttolerance),
    "-o",
    outputPath,
  ];

  if (options.tight) {
    potraceArgs.push("--tight");
  }

  potraceArgs.push(tempPath);

  const result = spawnSync(potraceExe, potraceArgs, {
    cwd: rootDir,
    stdio: "inherit",
  });

  rmSync(tempPath, { force: true });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }

  console.log(`Wrote ${outputPath}`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
