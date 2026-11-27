// Downloads every image/SVG used by the site from Figma into public/images.
//
//   npm run fetch-assets
//
// The URLs in scripts/assets.json come from the Figma MCP server and EXPIRE after 7 days.
// If you get 403/404 errors, regenerate them (re-run the Figma design-to-code export) or
// export the assets manually from Figma into public/images using the same relative paths
// (the keys in assets.json, e.g. home/hero-banner.png).
import { mkdir, writeFile, stat } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(readFileSync(join(root, 'scripts/assets.json'), 'utf8'));
const force = process.argv.includes('--force');

const entries = Object.entries(manifest);
let ok = 0;
let skipped = 0;
const failed = [];

async function exists(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function download([rel, url]) {
  const dest = join(root, 'public/images', rel);
  if (!force && (await exists(dest))) {
    skipped++;
    return;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length === 0) throw new Error('empty response');
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, buf);
  ok++;
}

// Small pool so we don't hammer the server
const queue = [...entries];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      try {
        await download(item);
      } catch (err) {
        failed.push(`${item[0]}: ${err.message}`);
      }
    }
  }),
);

console.log(`Downloaded ${ok}, skipped ${skipped} (already present), failed ${failed.length} of ${entries.length}.`);
if (failed.length) {
  console.error('\nFailed:\n  ' + failed.join('\n  '));
  console.error('\nThe Figma asset links expire after 7 days. See the note at the top of this script.');
  process.exit(1);
}
