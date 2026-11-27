import { chmodSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const MAX_BYTES = 1024 * 1024;

const imgBytes = readFileSync(new URL('./entry.png', import.meta.url));
if (imgBytes.byteLength === 0 || imgBytes.byteLength > MAX_BYTES) {
  throw new Error(`Image size ${imgBytes.byteLength} outside 1 MiB limit`);
}
if (!imgBytes.subarray(0, 8).equals(PNG_MAGIC)) {
  throw new Error('entry.png missing valid PNG signature');
}

const width = imgBytes.readUInt32BE(16);
const height = imgBytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`Expected 1024x1024 PNG, got ${width}x${height}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const dest = join(outDir, 'entry.png');
writeFileSync(dest, imgBytes, { mode: 0o644 });
chmodSync(dest, 0o644);
