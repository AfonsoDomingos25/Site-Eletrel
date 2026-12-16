// Cria a pasta de um serviço novo a partir do modelo.
// Uso:  npm run novo-servico -- "Reparação de compressores"
import { cpSync, existsSync, readFileSync, writeFileSync } from 'node:fs';

const nome = process.argv.slice(2).join(' ').trim();
if (!nome) {
  console.error('Indique o nome do serviço. Exemplo:\n  npm run novo-servico -- "Reparação de compressores"');
  process.exit(1);
}
const slug = nome
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const base = 'src/content/servicos';
const dest = `${base}/${slug}`;
if (existsSync(dest)) {
  console.error(`Já existe a pasta ${dest}.`);
  process.exit(1);
}
cpSync(`${base}/_modelo`, dest, { recursive: true });

// Preenche o título e retira o bloco de instruções do topo
const file = `${dest}/servico.md`;
let md = readFileSync(file, 'utf8');
md = md.replace(/^---\n(#.*\n)+/, '---\n');
md = md.replace(/^titulo: .*$/m, `titulo: ${JSON.stringify(nome)}`);
md = md.replace(/^tituloCurto: .*?(\s+#.*)?$/m, (_, c = '') => `tituloCurto: ${JSON.stringify(nome)}${c}`);
writeFileSync(file, md);

console.log(`Serviço criado: ${dest}/
  1. Edite ${file}
  2. Logótipos das marcas → ${dest}/marcas/
  3. Fotografias          → ${dest}/fotos/
  4. Veja o resultado com: npm run dev   →  http://localhost:4321/servicos/${slug}/`);
