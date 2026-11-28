// Generates small AVIF thumbnails for /links/ out of the store product images.
//
// The store thumbs are 600–800px squares meant for the /store/ grid. /links/
// renders them at 112px, so downloading the originals costs ~95KB for three rows
// on a phone in an in-app browser. This writes a THUMB_SIZE copy of each product
// thumb to public/images/store/thumbs/**, mirroring the source path, which
// brings that to a fraction of it.
//
// Only the `thumb` fields of products.ts are processed — /links/ never shows a
// gallery image. Runs before dev/build and is idempotent: a file is rebuilt only
// when its source is newer, so the normal case is a file check and no image work.
import sharp from 'sharp';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const PRODUCTS = 'src/data/products.ts';
const PUBLIC = 'public';
const OUT_PREFIX = '/images/store/thumbs/';
const THUMB_SIZE = 320; // 112px on screen; 320 covers 2x DPR with room to spare

/** Newest mtime, or 0 when the file does not exist yet. */
async function mtime(path) {
  try {
    return (await stat(path)).mtimeMs;
  } catch {
    return 0;
  }
}

// products.ts is hand-maintained JSON-with-comments, so a targeted match on the
// `thumb` field is enough and avoids needing a TS loader just for this.
const source = await readFile(PRODUCTS, 'utf8');
const thumbs = [...source.matchAll(/^\s*"thumb":\s*"([^"]+)"/gm)].map(
  (match) => match[1],
);

if (thumbs.length === 0) {
  throw new Error(
    `[thumbs] No "thumb" fields found in ${PRODUCTS}. ` +
      'If the file was reformatted, update the pattern in scripts/make-thumbs.mjs.',
  );
}

/**
 * Width an existing output was written at, or 0 when it is missing or
 * unreadable.
 */
async function outputWidth(path) {
  if ((await mtime(path)) === 0) return 0;
  try {
    return (await sharp(path).metadata()).width ?? 0;
  } catch {
    return 0;
  }
}

let written = 0;
let skipped = 0;

for (const thumb of thumbs) {
  // '/images/store/stray/stray_thumb.avif' -> '/images/store/thumbs/stray/stray_thumb.avif'
  if (!thumb.startsWith('/images/store/')) {
    throw new Error(`[thumbs] Unexpected thumb path "${thumb}"`);
  }
  const relative = thumb.slice('/images/store/'.length);
  const input = join(PUBLIC, 'images/store', relative);
  const output = join(PUBLIC, OUT_PREFIX.slice(1), relative.replace(/\.[^.]+$/, '.avif'));

  if ((await mtime(input)) === 0) {
    throw new Error(`[thumbs] Missing source image "${input}" (from products.ts)`);
  }

  // The existing output is its own record of what size it was built at: mtime
  // alone would not notice a change to THUMB_SIZE, since every output would
  // still be newer than its source, and the old size would stick around.
  const fresh =
    (await mtime(output)) >= (await mtime(input)) &&
    (await outputWidth(output)) === THUMB_SIZE;

  if (fresh) {
    skipped++;
    continue;
  }

  await mkdir(dirname(output), { recursive: true });
  await sharp(input)
    .resize(THUMB_SIZE, THUMB_SIZE, { fit: 'cover' })
    .avif({ quality: 55, effort: 6 })
    .toFile(output);
  written++;
}

console.log(
  `[thumbs] ${written} generated at ${THUMB_SIZE}px, ${skipped} up to date`,
);