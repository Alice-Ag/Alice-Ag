/**
 * Alice.exe profile asset helper.
 * The checked-in SVGs are intentionally self-contained so GitHub can render them
 * without a build step. Run with: node scripts/build-assets.mjs
 */
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
const root = new URL('../assets/labels/', import.meta.url);
const files = (await readdir(root)).filter((f) => f.endsWith('.svg')).sort();
for (const file of files) {
  const svg = await readFile(new URL(file, root), 'utf8');
  if (!svg.includes('<svg') || !svg.includes('</svg>')) throw new Error(`Invalid SVG: ${file}`);
  console.log(`✓ ${file}`);
}
console.log(`Checked ${files.length} Alice.exe section headers.`);
