import { copyFileSync, lstatSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));

// Only player-facing files belong on a web server or in a native bundle.
const assets = [
  'index.html', 'manifest.json', 'sw.js', 'icons/icon-192.svg', 'css/style.css',
  'js/data.js', 'js/game.js', 'js/ui.js', 'js/main.js'
];
for (const path of assets) {
  if (!lstatSync(path).isFile() || lstatSync(dirname(path)).isSymbolicLink()) {
    throw new Error('Expected a regular asset at ' + path);
  }
}
rmSync('dist', { recursive: true, force: true });
for (const path of assets) {
  const output = join('dist', path);
  mkdirSync(dirname(output), { recursive: true });
  copyFileSync(path, output);
}
console.log('Built ' + assets.length + ' files in dist/');
