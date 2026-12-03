// Optimiza las fotos originales (hasta 7 MB) a WebP en varios tamaños.
// Uso:  node scripts/optimize-images.mjs   (desde la raíz de Union-Eterna)
import sharp from 'sharp';
import { readdir, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve(process.cwd(), '..', 'assets');
const OUT = path.resolve(process.cwd(), 'public', 'images');

const WIDTHS = [2000, 1400, 1000, 640];
const QUALITY = 80;

const IMG_RE = /\.(jpe?g|png|webp)$/i;

async function main() {
  await mkdir(OUT, { recursive: true });
  const files = (await readdir(SRC)).filter((f) => IMG_RE.test(f)).sort();

  const manifest = {};

  for (const file of files) {
    const input = path.join(SRC, file);
    const base = path.basename(file, path.extname(file))
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const meta = await sharp(input).metadata();
    const origW = meta.width ?? 0;
    const widths = WIDTHS.filter((w) => w < origW);
    if (!widths.length) widths.push(origW);

    const variants = [];
    for (const w of widths) {
      const outName = `${base}-${w}.webp`;
      await sharp(input)
        .rotate() // respeta orientación EXIF
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(path.join(OUT, outName));
      variants.push({ width: w, file: `images/${outName}` });
    }

    manifest[file] = {
      width: origW,
      height: meta.height ?? 0,
      orientation: origW >= (meta.height ?? 0) ? 'landscape' : 'portrait',
      variants,
    };
    console.log(`✓ ${file} -> ${variants.length} variantes`);
  }

  await writeFile(
    path.join(OUT, 'manifest.json'),
    JSON.stringify(manifest, null, 2),
    'utf8',
  );
  console.log(`\nListo. ${files.length} imágenes optimizadas en public/images`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
