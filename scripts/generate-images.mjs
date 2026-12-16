// Gera os ícones (favicon, Apple) e a imagem de partilha (Open Graph)
// a partir do logótipo oficial vetorizado em src/assets/brand/logo-paths.ts.
// Uso: node scripts/generate-images.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';
import { MARK_PATHS, WORD_PATH, BRAND_YELLOW } from '../src/assets/brand/logo-paths.ts';

const INK = '#16181b';
const mark = MARK_PATHS.join('');

// --- Favicon SVG: "e" amarelo sobre quadrado escuro arredondado (legível em separadores claros e escuros)
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" rx="200" fill="${INK}"/><path transform="translate(95 113) scale(0.89)" fill="${BRAND_YELLOW}" fill-rule="evenodd" d="${mark}"/></svg>`;
writeFileSync('public/favicon.svg', favicon);
await sharp(Buffer.from(favicon)).resize(48, 48).png().toFile('public/favicon.png');
await sharp(Buffer.from(favicon)).resize(512, 512).png().toFile('public/icon-512.png');

// --- Apple touch icon (sem cantos: o iOS arredonda sozinho)
const apple = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"><rect width="1000" height="1000" fill="${INK}"/><path transform="translate(140 155) scale(0.79)" fill="${BRAND_YELLOW}" fill-rule="evenodd" d="${mark}"/></svg>`;
await sharp(Buffer.from(apple)).resize(180, 180).png().toFile('public/apple-touch-icon.png');

// --- Open Graph 1200x630
let grid = '';
for (let x = 0; x <= 1200; x += 48) grid += `<path d="M${x} 0V630" stroke="#ffffff" stroke-opacity=".06"/>`;
for (let y = 0; y <= 630; y += 48) grid += `<path d="M0 ${y}H1200" stroke="#ffffff" stroke-opacity=".06"/>`;

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${INK}"/>${grid}
<rect y="618" width="420" height="12" fill="${BRAND_YELLOW}"/>
<path transform="translate(80 78) scale(0.118)" fill="${BRAND_YELLOW}" fill-rule="evenodd" d="${mark}"/>
<path transform="translate(212 112) scale(0.2)" fill="#c4c7c6" fill-rule="evenodd" d="${WORD_PATH}"/>
<text x="80" y="330" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="60" fill="#ffffff">Bobinagem e eletromecânica</text>
<text x="80" y="402" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="60" fill="${BRAND_YELLOW}">industrial em Turquel</text>
<text x="80" y="500" font-family="Menlo, monospace" font-size="26" fill="#a9adb4">Motores · Travões elétricos · Bombas · Geradores · Ferramentas</text>
<text x="80" y="550" font-family="Menlo, monospace" font-size="26" fill="#a9adb4">262 919 023 · geral@eletrel.pt</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile('public/og-default.png');

console.log('Gerados: public/favicon.svg, favicon.png, icon-512.png, apple-touch-icon.png, og-default.png');
