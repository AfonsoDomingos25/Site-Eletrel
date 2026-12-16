// Verifica links internos e âncoras no site gerado (dist/).
// Uso: npm run build && npm run check:links
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = 'dist';
const files = [];
(function walk(d) {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.html')) files.push(p);
  }
})(DIST);

const idsByPage = new Map();
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  idsByPage.set(f, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
}

function resolve(path) {
  const clean = decodeURIComponent(path.split('?')[0]);
  const candidates = [join(DIST, clean), join(DIST, clean, 'index.html'), join(DIST, clean + '.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile());
}

let errors = 0, checked = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(url) || url.includes("${")) continue; // ignora externos e JS inline
    checked++;
    const [path, hash] = url.split('#');
    const target = path ? resolve(path) : f;
    if (!target) { console.error(`✗ ${relative(DIST, f)} → ${url} (não existe)`); errors++; continue; }
    if (hash && target.endsWith('.html') && !idsByPage.get(target)?.has(hash)) {
      console.error(`✗ ${relative(DIST, f)} → ${url} (âncora #${hash} não existe)`); errors++;
    }
  }
}
console.log(`${files.length} páginas, ${checked} links internos verificados, ${errors} erro(s).`);
process.exit(errors ? 1 : 0);
