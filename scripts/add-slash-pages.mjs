// GitHub Pages serves `projects.html` at /projects but 404s on /projects/.
// Copy each page to `<page>/index.html` so both forms resolve. Runs after
// pagefind so the copies are not indexed twice.
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { basename, join } from 'node:path';

const DIST = 'dist';
let count = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (
      entry.name.endsWith('.html') &&
      !['index.html', '404.html'].includes(entry.name)
    ) {
      const target = join(dir, basename(entry.name, '.html'));
      mkdirSync(target, { recursive: true });
      copyFileSync(full, join(target, 'index.html'));
      count += 1;
    }
  }
}

walk(DIST);
console.log(`add-slash-pages: wrote ${count} trailing-slash copies.`);
