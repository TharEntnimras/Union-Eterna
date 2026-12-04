// Genera favicon.ico + PNGs a partir de public/favicon.svg.
// Uso: node scripts/generate-favicon.mjs  (define CHROME_PATH si hace falta)
import { spawn } from 'node:child_process';
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC = path.join(ROOT, 'public');
const SVG_PATH = path.join(PUBLIC, 'favicon.svg');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) {
  console.error('No se encontró Chrome/Edge. Define la variable CHROME_PATH.');
  process.exit(1);
}

const svg = await readFile(SVG_PATH, 'utf8');
const dir = await mkdtemp(path.join(tmpdir(), 'favicon-'));
const htmlPath = path.join(dir, 'fav.html');
const basePng = path.join(dir, 'base.png');

await writeFile(
  htmlPath,
  `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;padding:0;background:transparent}
    svg{display:block;width:256px;height:256px}
  </style></head><body>${svg}</body></html>`,
  'utf8',
);

await new Promise((resolve, reject) => {
  const proc = spawn(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--no-sandbox',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--default-background-color=00000000',
      '--window-size=256,256',
      `--screenshot=${basePng}`,
      pathToFileURL(htmlPath).href,
    ],
    { stdio: 'ignore' },
  );
  proc.on('exit', (code) => (code === 0 ? resolve() : reject(new Error('Chrome salió con ' + code))));
  proc.on('error', reject);
});

const sizes = [16, 32, 48, 64];
const pngs = {};
for (const size of sizes) {
  pngs[size] = await sharp(basePng).resize(size, size).png().toBuffer();
}

await sharp(basePng).resize(32, 32).png().toFile(path.join(PUBLIC, 'favicon-32.png'));
await sharp(basePng).resize(180, 180).png().toFile(path.join(PUBLIC, 'apple-touch-icon.png'));

// ICO con entradas PNG (soportado por todos los navegadores modernos).
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);

let offset = 6 + 16 * sizes.length;
const directory = Buffer.alloc(16 * sizes.length);
sizes.forEach((size, i) => {
  const b = i * 16;
  directory.writeUInt8(size >= 256 ? 0 : size, b);
  directory.writeUInt8(size >= 256 ? 0 : size, b + 1);
  directory.writeUInt8(0, b + 2);
  directory.writeUInt8(0, b + 3);
  directory.writeUInt16LE(1, b + 4);
  directory.writeUInt16LE(32, b + 6);
  directory.writeUInt32LE(pngs[size].length, b + 8);
  directory.writeUInt32LE(offset, b + 12);
  offset += pngs[size].length;
});

await writeFile(
  path.join(PUBLIC, 'favicon.ico'),
  Buffer.concat([header, directory, ...sizes.map((s) => pngs[s])]),
);

await rm(dir, { recursive: true, force: true });
console.log('Favicons generados: favicon.ico, favicon-32.png, apple-touch-icon.png');
